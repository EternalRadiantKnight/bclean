<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class productSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $images = [
            'https://img.inews.co.id/media/600/files/inews_new/2024/02/19/Cara_membuat_bingkai_kardus.jpg',
            'https://m.indonesian.aromahomecandle.com/photo/pt148595050-glass_bottle_essential_oil_aromatherapy_stick_clear_household_reed_diffuser.jpg',
            'https://i.pinimg.com/236x/c2/cb/05/c2cb053112f4e0ec131c577ab58cb626.jpg',
            'https://asset.kompas.com/crops/oML-FUtuYP0wg-Nyvk5gdmX71gI=/0x55:789x581/780x390/data/photo/2023/07/12/64ae13707e6e6.png',
            'https://i.etsystatic.com/5476938/r/il/7a1be8/1883930665/il_570xN.1883930665_eit9.jpg',
            'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT6sjGT32SzInPAJyiyqIlMqV0s1daTZrKOtpfgh_HPCc9dmGHS',
            'https://i0.wp.com/cdn.makezine.com/uploads/2008/12/bbumikea.jpg?resize=600,400&ssl=1',
            'https://www.radium.co.id/uploads/article/2017/10/article8.jpg',
            'https://asset-2.tstatic.net/kaltim/foto/bank/thumbnails2/laci-dari-kardus_20160313_154948.jpg',
            'https://media-public.dekoruma.com/article/2025/03/Membuat-Pot-Bunga-Gantung-Sederhana-dari-Botol-Plastik.webp',
            'https://pinhome-blog-assets-public.s3.ap-southeast-1.amazonaws.com/2022/09/bunga-warna-warni.jpg',
            'https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,q_auto:best,w_640/v1564546772/pc_wgd104781_cathouse3a_hd_0_vert_htedzu.jpg',
            'https://3.bp.blogspot.com/-eztCjxfLm5A/WvUKy6R86TI/AAAAAAAAMR0/kGA4lnRL8y8--KvM8UDiDm0gPGRJQ9mPACK4BGAYYCw/s640/diy-ubah-kaleng-bekas-jadi-wadah-lampu-cantik-e1504560208472.jpg',
            'https://i5.walmartimages.com/asr/5ad29e8c-217a-4cf1-b179-516ed0e6306c.f1f695dc4b33bf9d32975009711a14de.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF',
            'https://t-2.tstatic.net/pekanbaru/foto/bank/images/Kunci-Jawaban-Bahasa-Indonesia-Kelas-5-Halaman-94-Kurikulum-Merdeka-Belajar-SD-MI-1.jpg',
            'https://down-id.img.susercontent.com/file/933992915ef35065961cee0c08cfa340',
            'https://down-id.img.susercontent.com/file/sg-11134201-7rbl6-lowei6jq3nlyf3',
    
        ];

        $names = [
            'Bingkai Kardus',
            'Diffuser Aromaterapi',
            'Bunga Kertas',
            'Celengan Plastik',
            'Bingkai Kertas',
            'Kap Lampu Botol',
            'Kap Lampu Kaleng',
            'Keranjang Kertas',
            'Lemari Rak Kardus',
            'Pot gantung Botol Plastik',
            'Pot Tanaman Kaleng',
            'Rumah Kucing Kardus',
            'Tempat Lilin Kaleng',
            'Tempat Pensil Botol Plastik',
            'Tempat Pensil Kaleng',
            'Truk Kardus',
            'Vas Bunga Botol Beling',
        ];

        for ($i = 0; $i < count($names); $i++) {
            Product::create([
                'name' => $names[$i],
                'description' => 'Deskripsi produk ' . ($i + 1),
                'price' => rand(10000, 50000), // harga acak antara 10.000 dan 50.000
                'quantity' => rand(1, 100), // jumlah stok acak antara 1 dan 100
                'image' => $images[$i],
                'status' => 'available', // status default
            ]);
        }
    }
}
