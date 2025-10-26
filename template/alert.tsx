// ALERT WARNING
<Alert className="mb-5 border-yellow-500 bg-yellow-50 text-yellow-800">
    <AlertTitle>Data kosong</AlertTitle>
    <AlertDescription>Belum ada data petinggi universitas</AlertDescription>
</Alert>

// ALERT SUCCESS
<Alert className="mb-5 border-green-500 bg-green-50 text-green-800">
    <CheckCircle />
    <AlertTitle>Berhasil</AlertTitle>
    <AlertDescription>{flash.success}</AlertDescription>
</Alert>


// ALERTT ERROR
<Alert className="mb-5 border-red-500 bg-red-50 text-red-800">
    <X />
    <AlertTitle>Gagal</AlertTitle>
    <AlertDescription>{flash.error}</AlertDescription>
</Alert>