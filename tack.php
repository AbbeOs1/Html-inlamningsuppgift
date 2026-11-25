<?php
// Kontrollerar om sidan öppnades via ett skickat POST-formulär
$isPostRequest = ($_SERVER['REQUEST_METHOD'] === 'POST');
