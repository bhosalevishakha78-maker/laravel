<?php
return 
[

'paths' => ['api/*', 'sanctum/csrf-cookie', 'auth/*'],
'allowed_methods' => ['*'],
'allowed_origins' => ['http://localhost:3000'], // React port
'allowed_headers' => ['*'],
'supports_credentials' => true,
];
[
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['http://localhost:5173', 'http://localhost:3000'],
'credentials' => true,

];