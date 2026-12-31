export default function LuasKelilingPersegi() {
    const panjang = 10;
    const lebar = 5;
    const luas = panjang * lebar;
    const keliling = 2 * (panjang + lebar);

    const pesan = `Persegi panjang dengan panjang sisi ${panjang} dan ${lebar} memiliki luas ${luas} dan keliling ${keliling}.`;
    
    // Tercetak di terminal/console server
    console.log(pesan);

    return (
        <main style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Tugas 1a: Hitung Luas dan Keliling Persegi Panjang</h1>
            <p>{pesan}</p>
        </main>
    );
}