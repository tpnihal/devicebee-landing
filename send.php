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
$part = function ($type, $content) { return "Content-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($content)); };
$body = "--$bd\r\n" . $part('text/plain', $text) . "--$bd\r\n" . $part('text/html', $html) . "--$bd--";
$enc = function ($v) { return '=?UTF-8?B?' . base64_encode($v) . '?='; };
$headers = ['From: DeviceApps Website <' . TO . '>', 'Reply-To: ' . $enc(mb_substr($name, 0, 30)) . ' <' . $email . '>', 'MIME-Version: 1.0', "Content-Type: multipart/alternative; boundary=\"$bd\"", 'X-Mailer: DeviceApps-Form'];
$subject = $enc(mb_substr('New enquiry: ' . $name . ($svc ? ' (' . $svc[0] . ')' : ''), 0, 40));

// Sends through the mailbox's own SMTP login. Returns '' on success, else the reason.
function smtp_send($c, $to, $subject, $headers, $body) {
    $s = @stream_socket_client('ssl://' . $c['host'] . ':' . $c['port'], $no, $err, 12);
    if (!$s) return "connect: $err";
    stream_set_timeout($s, 12);
    $cmd = function ($line, $want) use ($s) {
        if ($line !== null) fwrite($s, $line . "\r\n");
        $r = ''; while (($l = fgets($s, 1024)) !== false) { $r = $l; if (strlen($l) < 4 || $l[3] !== '-') break; }
        return (int)$r === $want ? '' : 'expected ' . $want . ', got: ' . trim($r);
    };
    $msg = implode("\r\n", array_merge(['Date: ' . date('r'), 'Message-ID: <' . bin2hex(random_bytes(12)) . '@deviceapps.ae>', 'To: ' . $to, 'Subject: ' . $subject], $headers)) . "\r\n\r\n" . $body;
    $msg = preg_replace('/^\./m', '..', $msg);
    $steps = [[null, 220], ['EHLO deviceapps.ae', 250], ['AUTH LOGIN', 334], [base64_encode($c['user']), 334], [base64_encode($c['pass']), 235],
        ['MAIL FROM:<' . $c['user'] . '>', 250], ['RCPT TO:<' . $to . '>', 250], ['DATA', 354], [$msg . "\r\n.", 250]];
    foreach ($steps as $i => $st) { if ($e = $cmd($st[0], $st[1])) { fclose($s); return "step $i: $e"; } }
    @fwrite($s, "QUIT\r\n"); fclose($s);
    return '';
}

// SMTP login lives outside public_html, so it is never public and a deploy never touches it.
$cfg = json_decode((string)@file_get_contents(dirname(__DIR__) . '/mail.config.json'), true);
if (!empty($cfg['pass'])) {
    $err = smtp_send($cfg, TO, $subject, $headers, $body);
    if ($err) error_log('DeviceApps form SMTP ' . $err);
    $sent = $err === '';
    if ($sent) { // confirmation to the visitor; leaves out their free text so the form cannot be used to send spam to others
        $hi = trim(mb_substr(preg_replace('/[^\p{L}\p{M} \'-]/u', '', $name), 0, 40));
        $p1 = 'Thank you for contacting DeviceApps. We have received your enquiry and our team will get back to you shortly.';
        $p2 = 'You can also reply to this email or call +971 52 519 5366.';
        $ct = "Hello $hi,\n\n$p1\n\n$p2\n\nDeviceApps\nhttps://deviceapps.ae\n";
        $ch = '<!doctype html><html><body style="margin:0;background:#f3f6ff;font-family:Arial,Helvetica,sans-serif"><div style="max-width:600px;margin:0 auto;padding:24px"><div style="background:#272780;border-radius:16px 16px 0 0;padding:22px 26px;color:#fff;font-size:22px;font-weight:700">DeviceApps</div><div style="background:#fff;border-radius:0 0 16px 16px;padding:24px 26px;color:#0d1140;font-size:15px;line-height:1.6"><p style="margin-top:0">Hello ' . $e($hi) . ',</p><p>' . $p1 . '</p><p>' . $p2 . '</p><p style="margin-bottom:0"><a href="https://deviceapps.ae" style="color:#1e7bff">deviceapps.ae</a></p></div></div></body></html>';
        $cb = "--$bd\r\n" . $part('text/plain', $ct) . "--$bd\r\n" . $part('text/html', $ch) . "--$bd--";
        $cerr = smtp_send($cfg, $email, 'We received your enquiry | DeviceApps', ['From: DeviceApps <' . TO . '>', 'Reply-To: ' . TO, 'Auto-Submitted: auto-replied', 'MIME-Version: 1.0', "Content-Type: multipart/alternative; boundary=\"$bd\""], $cb);
        if ($cerr) error_log('DeviceApps form confirmation ' . $cerr);
    }
} else {
    $sent = @mail(TO, $subject, $body, implode("\r\n", $headers), '-f' . TO);
}
out($sent ? true : false, $sent ? 'Sent' : 'Could not send right now. Please email info@deviceapps.ae.', $sent ? 200 : 500);
