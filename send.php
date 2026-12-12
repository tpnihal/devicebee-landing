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
$host = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'deviceapps.ae');
$bd = 'da_' . md5(uniqid('', true));
$body = "--$bd\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n$text\r\n--$bd\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n$html\r\n--$bd--";
$headers = ['From: DeviceApps Website <' . TO . '>', 'Reply-To: ' . $name . ' <' . $email . '>', 'MIME-Version: 1.0', "Content-Type: multipart/alternative; boundary=\"$bd\"", 'X-Mailer: DeviceApps-Form'];
$subject = '=?UTF-8?B?' . base64_encode('New enquiry: ' . $name . ($svc ? ' (' . $svc[0] . ')' : '')) . '?=';
$sent = @mail(TO, $subject, $body, implode("\r\n", $headers), '-f' . TO);
out($sent ? true : false, $sent ? 'Sent' : 'Could not send right now. Please email info@deviceapps.ae.', $sent ? 200 : 500);
