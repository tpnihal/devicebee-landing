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
$body = "New enquiry from the DeviceApps website\n\nName: $name\nPhone: $phone\nEmail: $email\nBudget: " . ($budget ?: '-') . "\nServices: " . ($svc ? implode(', ', $svc) : '-') . "\nPage: " . ($page ?: '-') . "\n\nMessage:\n" . ($msg ?: '-') . "\n\nIP: $ip\n";
$host = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'deviceapps.ae');
$headers = ['From: DeviceApps Website <' . TO . '>', 'Reply-To: ' . $name . ' <' . $email . '>', 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'X-Mailer: DeviceApps-Form'];
$subject = '=?UTF-8?B?' . base64_encode('New enquiry: ' . $name . ($svc ? ' (' . $svc[0] . ')' : '')) . '?=';
$sent = @mail(TO, $subject, $body, implode("\r\n", $headers), '-f' . TO);
out($sent ? true : false, $sent ? 'Sent' : 'Could not send right now. Please email info@deviceapps.ae.', $sent ? 200 : 500);
