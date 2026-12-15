<?php
// DeviceApps enquiry handler: validates the quote form and mails it to the team inbox.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
const TO = 'info@deviceapps.ae';
function out($ok, $msg = '', $code = 200) { http_response_code($code); echo json_encode(['ok' => $ok, 'message' => $msg]); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 'Method not allowed', 405);
if (!empty($_POST['website'])) out(true); // honeypot: bots fill this, pretend success
$clean = function ($v, $max = 2000) { $v = trim((string)$v); $v = str_replace(["\r", "\0"], '', $v); return mb_substr($v, 0, $max); };
$line = function ($v, $max = 200) use ($clean) { return preg_replace('/[\r\n]+/', ' ', $clean($v, $max)); };
$name = $line($_POST['name'] ?? ''); $phone = $line($_POST['phone'] ?? '', 40); $email = $line($_POST['email'] ?? '', 150);
$budget = $line($_POST['budget'] ?? ''); $msg = $clean($_POST['message'] ?? '', 4000); $page = $line($_POST['page'] ?? '', 200);
$svc = $_POST['services'] ?? []; if (!is_array($svc)) $svc = [$svc];
$svc = array_slice(array_map(function ($s) use ($line) { return $line($s, 80); }, $svc), 0, 12);
if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(false, 'Please fill in your name, phone and a valid email.', 422);
// simple rate limit: 5 sends / 10 min per IP
$ip = $_SERVER['REMOTE_ADDR'] ?? '0'; $f = sys_get_temp_dir() . '/da_rl_' . md5($ip);
$hits = array_filter(is_file($f) ? (array)json_decode(@file_get_contents($f), true) : [], function ($t) { return $t > time() - 600; });
if (count($hits) >= 5) out(false, 'Too many requests, please try again later.', 429);
$hits[] = time(); @file_put_contents($f, json_encode(array_values($hits)));
$e = function ($v) { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); };
$rows = ['Name' => $name, 'Phone' => $phone, 'Email' => $email, 'Budget' => $budget ?: '-', 'Services' => $svc ? implode(', ', $svc) : '-', 'Page' => $page ?: '-'];
$tr = ''; foreach ($rows as $k => $v) $tr .= '<tr><td style="padding:10px 14px;color:#6b7194;font-size:13px;width:120px;border-bottom:1px solid #eef1fb">' . $e($k) . '</td><td style="padding:10px 14px;color:#0d1140;font-size:15px;font-weight:600;border-bottom:1px solid #eef1fb">' . $e($v) . '</td></tr>';
$html = '<!doctype html><html><body style="margin:0;background:#f3f6ff;font-family:Arial,Helvetica,sans-serif"><div style="max-width:600px;margin:0 auto;padding:24px"><div style="background:#272780;border-radius:16px 16px 0 0;padding:22px 26px;color:#fff"><div style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.8">DeviceApps</div><div style="font-size:22px;font-weight:700;margin-top:4px">New project enquiry</div></div><div style="background:#fff;border-radius:0 0 16px 16px;padding:8px 12px 24px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse">' . $tr . '</table><div style="padding:16px 14px 4px;color:#6b7194;font-size:13px">Message</div><div style="padding:0 14px;color:#0d1140;font-size:15px;line-height:1.6;white-space:pre-wrap">' . $e($msg ?: '-') . '</div><div style="padding:22px 14px 0"><a href="mailto:' . $e($email) . '" style="background:#1e7bff;color:#fff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:700;font-size:14px;display:inline-block">Reply to ' . $e($name) . '</a></div></div><p style="text-align:center;color:#8a90b0;font-size:12px;margin-top:16px">Sent from the DeviceApps website contact form</p></div></body></html>';
$text = "New project enquiry (DeviceApps website)\n\n"; foreach ($rows as $k => $v) $text .= "$k: $v\n"; $text .= "\nMessage:\n" . ($msg ?: '-') . "\n";
$subject = 'New enquiry: ' . mb_substr($name, 0, 60) . ($svc ? ' (' . $svc[0] . ')' : '');

// Sends one email through the Resend API. Returns '' on success, else the reason.
function resend($key, $mail) {
    $c = curl_init('https://api.resend.com/emails');
    curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_TIMEOUT => 15,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $key, 'Content-Type: application/json', 'User-Agent: contact-form/1.0'],
        CURLOPT_POSTFIELDS => json_encode($mail, JSON_INVALID_UTF8_SUBSTITUTE)]);
    $r = curl_exec($c); $code = curl_getinfo($c, CURLINFO_HTTP_CODE); $err = curl_error($c);
    return $code === 200 ? '' : "HTTP $code " . ($err ?: $r);
}

// The API key lives outside public_html, so it is never public and a deploy never touches it.
$cfg = json_decode((string)@file_get_contents(dirname(__DIR__) . '/mail.config.json'), true);
$key = $cfg['resend_key'] ?? '';
$err = $key === '' ? 'no API key on the server' : resend($key, ['from' => 'DeviceApps Website <forms@deviceapps.ae>', 'to' => [TO], 'reply_to' => $email, 'subject' => $subject, 'html' => $html, 'text' => $text]);
if ($err) error_log('DeviceApps form: ' . $err);
$sent = $err === '';
if ($sent) { // confirmation to the visitor; leaves out their free text so the form cannot be used to send spam to others
    $hi = trim(mb_substr(preg_replace('/[^\p{L}\p{M} \'-]/u', '', $name), 0, 40));
    $p1 = 'Thank you for contacting DeviceApps. We have received your enquiry and our team will get back to you shortly.';
    $p2 = 'You can also reply to this email or call +971 52 519 5366.';
    $ct = "Hello $hi,\n\n$p1\n\n$p2\n\nDeviceApps\nhttps://deviceapps.ae\n";
    $ch = '<!doctype html><html><body style="margin:0;background:#f3f6ff;font-family:Arial,Helvetica,sans-serif"><div style="max-width:600px;margin:0 auto;padding:24px"><div style="background:#272780;border-radius:16px 16px 0 0;padding:22px 26px;color:#fff;font-size:22px;font-weight:700">DeviceApps</div><div style="background:#fff;border-radius:0 0 16px 16px;padding:24px 26px;color:#0d1140;font-size:15px;line-height:1.6"><p style="margin-top:0">Hello ' . $e($hi) . ',</p><p>' . $p1 . '</p><p>' . $p2 . '</p><p style="margin-bottom:0"><a href="https://deviceapps.ae" style="color:#1e7bff">deviceapps.ae</a></p></div></div></body></html>';
    $cerr = resend($key, ['from' => 'DeviceApps <forms@deviceapps.ae>', 'to' => [$email], 'reply_to' => TO, 'subject' => 'We received your enquiry | DeviceApps', 'html' => $ch, 'text' => $ct, 'headers' => ['Auto-Submitted' => 'auto-replied']]);
    if ($cerr) error_log('DeviceApps form confirmation: ' . $cerr);
}
out($sent ? true : false, $sent ? 'Sent' : 'Could not send right now. Please email info@deviceapps.ae.', $sent ? 200 : 500);
