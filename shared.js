// Shared constants and helpers for DHANUSH Narpani Iyakkam Portals
window.DNI_PORTAL = (() => {
  const TAMIL_NADU_DISTRICTS = [
    { name: 'South Chennai', taName: 'தென் சென்னை', code: 'SCH' },
    { name: 'South Chennai East', taName: 'தென் சென்னை கிழக்கு', code: 'SCE' },
    { name: 'Central Chennai', taName: 'மத்திய சென்னை', code: 'CCH' },
    { name: 'Vadachennai', taName: 'வடசென்னை', code: 'VCH' },
    { name: 'Vadachennai west', taName: 'வடசென்னை மேற்கு', code: 'VCW' },
    { name: 'Thiruvallur South', taName: 'திருவள்ளூர் தெற்கு', code: 'TLS' },
    { name: 'Thiruvallur West', taName: 'திருவள்ளூர் மேற்கு', code: 'TLW' },
    { name: 'Chengalpat', taName: 'செங்கல்பட்டு', code: 'CGL' },
    { name: 'Chennai Puranagar', taName: 'சென்னை புறநகர்', code: 'CPN' },
    { name: 'Kanjipuram', taName: 'காஞ்சிபுரம்', code: 'KPM' },
    { name: 'Cuddalore', taName: 'கடலூர்', code: 'CUD' },
    { name: 'Coimbatore', taName: 'கோயம்புத்தூர்', code: 'CBE' },
    { name: 'Coimbatore South', taName: 'கோயம்புத்தூர் தெற்கு', code: 'CBS' },
    { name: 'Vellore', taName: 'வேலூர்', code: 'VLR' },
    { name: 'Tirupaththur', taName: 'திருப்பத்தூர்', code: 'TPT' },
    { name: 'Ranipettai', taName: 'ராணிப்பேட்டை', code: 'RPT' },
    { name: 'Theni', taName: 'தேனி', code: 'THN' },
    { name: 'Viluppuram', taName: 'விழுப்புரம்', code: 'VPM' },
    { name: 'Pudhucherry', taName: 'புதுச்சேரி', code: 'PDY' },
    { name: 'Perambalur', taName: 'பெரம்பலூர்', code: 'PBL' },
    { name: 'Trichy', taName: 'திருச்சி', code: 'TRY' },
    { name: 'Thanjavur', taName: 'தஞ்சாவூர்', code: 'TNJ' },
    { name: 'Karur', taName: 'கரூர்', code: 'KRR' },
    { name: 'Namakkal east', taName: 'நாமக்கல் கிழக்கு', code: 'NME' },
    { name: 'Namakkal west/kumarapalayam', taName: 'நாமக்கல் மேற்கு / குமாரபாளையம்', code: 'NMW' },
    { name: 'Dharmapuri', taName: 'தருமபுரி', code: 'DMP' },
    { name: 'Krishnagiri', taName: 'கிருஷ்ணகிரி', code: 'KRI' },
    { name: 'Hosur', taName: 'ஓசூர்', code: 'HSR' },
    { name: 'Salem East', taName: 'சேலம் கிழக்கு', code: 'SLE' },
    { name: 'Salem West', taName: 'சேலம் மேற்கு', code: 'SLW' },
    { name: 'Erode', taName: 'ஈரோடு', code: 'ERD' },
    { name: 'Dindigul', taName: 'திண்டுக்கல்', code: 'DGL' },
    { name: 'Madurai', taName: 'மதுரை', code: 'MDU' },
    { name: 'Kanyakumari/Nagarkovil', taName: 'கன்னியாகுமரி / நாகர்கோவில்', code: 'KKM' },
    { name: 'Nagapatinam', taName: 'நாகப்பட்டினம்', code: 'NGP' },
    { name: 'Mayiladudurai', taName: 'மயிலாடுதுறை', code: 'MYD' },
    { name: 'Pudhukottai', taName: 'புதுக்கோட்டை', code: 'PDK' },
    { name: 'Viruthunagar South/Sivakasi', taName: 'விருதுநகர் தெற்கு / சிவகாசி', code: 'VNS' },
    { name: 'Viruthunagar North', taName: 'விருதுநகர் வடக்கு', code: 'VNN' },
    { name: 'Sivagangai/Karaikudi', taName: 'சிவகங்கை / காரைக்குடி', code: 'SVG' },
    { name: 'Thirunalveli', taName: 'திருநெல்வேலி', code: 'TVL' },
    { name: 'Thoothukudi', taName: 'தூத்துக்குடி', code: 'TTK' },
    { name: 'Ramanadhapuram', taName: 'ராமநாதபுரம்', code: 'RMD' },
    { name: 'Thiruppur', taName: 'திருப்பூர்', code: 'TPR' },
    { name: 'Thiruppur South', taName: 'திருப்பூர் தெற்கு', code: 'TPS' },
    { name: 'Thiruvannamalai', taName: 'திருவண்ணாமலை', code: 'TVM' },
    { name: 'Thiruvarur', taName: 'திருவாரூர்', code: 'TVR' },
    { name: 'Kallakurichi', taName: 'கள்ளக்குறிச்சி', code: 'KLK' },
    { name: 'Ariyalur', taName: 'அரியலூர்', code: 'ARY' },
    { name: 'Tenkasi', taName: 'தென்காசி', code: 'TNK' },
    { name: 'Madurai West', taName: 'மதுரை மேற்கு', code: 'MDW' }
  ];

  const DISTRICT_TALUKS = {
    Ariyalur: ['Andimadam', 'Ariyalur', 'Sendurai', 'Udayarpalayam'],
    Chengalpattu: ['Chengalpattu', 'Cheyyur', 'Madurantakam', 'Pallavaram', 'Tambaram', 'Thiruporur', 'Tirukalukundram', 'Vandalur'],
    Chennai: ['Alandur', 'Ambattur', 'Aminjikarai', 'Ayanavaram', 'Egmore', 'Guindy', 'Madhavaram', 'Maduravoyal', 'Mambalam', 'Mylapore', 'Perambur', 'Purasawalkam', 'Sholinganallur', 'Tiruvottiyur', 'Tondiarpet', 'Velachery'],
    Coimbatore: ['Anaimalai', 'Annur', 'Coimbatore North', 'Coimbatore South', 'Kinathukadavu', 'Madukkarai', 'Mettupalayam', 'Perur', 'Pollachi', 'Sulur', 'Valparai'],
    Cuddalore: ['Bhuvanagiri', 'Chidambaram', 'Cuddalore', 'Kattumannarkoil', 'Kurinjipadi', 'Panruti', 'Srimushnam', 'Tittakudi', 'Veppur', 'Virudhachalam'],
    Dharmapuri: ['Dharmapuri', 'Harur', 'Karimangalam', 'Nallampalli', 'Palacode', 'Pappireddipatti', 'Pennagaram'],
    Dindigul: ['Athoor', 'Dindigul East', 'Dindigul West', 'Gujiliamparai', 'Kodaikanal', 'Natham', 'Nilakottai', 'Oddanchatram', 'Palani', 'Vedasandur'],
    Erode: ['Anthiyur', 'Bhavani', 'Erode', 'Gobichettipalayam', 'Kodumudi', 'Modakurichi', 'Nambiyur', 'Perundurai', 'Sathyamangalam', 'Thalavadi'],
    Kallakurichi: ['Chinnasalem', 'Kallakurichi', 'Kalvarayan Hills', 'Sankarapuram', 'Tirukkoyilur', 'Ulundurpet'],
    Kancheepuram: ['Kancheepuram', 'Kundrathur', 'Sriperumbudur', 'Uthiramerur', 'Walajabad'],
    Kanniyakumari: ['Agastheeswaram', 'Kalkulam', 'Killiyoor', 'Thiruvattar', 'Thovalai', 'Vilavancode'],
    Karur: ['Aravakurichi', 'Kadavur', 'Karur', 'Krishnarayapuram', 'Kulithalai', 'Manmangalam', 'Pugalur'],
    Krishnagiri: ['Anchetty', 'Bargur', 'Denkanikottai', 'Hosur', 'Krishnagiri', 'Pochampalli', 'Shoolagiri', 'Uthangarai'],
    Madurai: ['Kalligudi', 'Madurai East', 'Madurai North', 'Madurai South', 'Madurai West', 'Melur', 'Peraiyur', 'Thirumangalam', 'Thiruparankundram', 'Usilampatti', 'Vadipatti'],
    Mayiladuthurai: ['Kuthalam', 'Mayiladuthurai', 'Sirkazhi', 'Tharangambadi'],
    Nagapattinam: ['Kilvelur', 'Nagapattinam', 'Thirukkuvalai', 'Vedaranyam'],
    Namakkal: ['Kolli Hills', 'Kumarapalayam', 'Mohanur', 'Namakkal', 'Paramathi Velur', 'Rasipuram', 'Sendamangalam', 'Tiruchengode'],
    Nilgiris: ['Coonoor', 'Gudalur', 'Kotagiri', 'Kundah', 'Pandalur', 'Udhagamandalam (Ooty)'],
    Perambalur: ['Alathur', 'Kunnam', 'Perambalur', 'Veppanthattai'],
    Pudukkottai: ['Alangudi', 'Aranthangi', 'Avudaiyarkoil', 'Gandarvakottai', 'Iluppur', 'Karambakudi', 'Kulathur', 'Manamelkudi', 'Ponnamaravathi', 'Pudukkottai', 'Thirumayam', 'Viralimalai'],
    Ramanathapuram: ['Kadaladi', 'Kamuthi', 'Kilakarai', 'Mudukulathur', 'Paramakudi', 'Rajasingamangalam', 'Ramanathapuram', 'Rameswaram', 'Tiruvadanai'],
    Ranipet: ['Arakkonam', 'Arcot', 'Nemili', 'Ranipet', 'Sholinghur', 'Walajah'],
    Salem: ['Attur', 'Edappadi', 'Gangavalli', 'Kadayampatti', 'Mettur', 'Omalur', 'Pethanaickenpalayam', 'Salem', 'Salem South', 'Salem West', 'Sankari', 'Thalaivasal', 'Vazhapadi', 'Yercaud'],
    Sivagangai: ['Devakottai', 'Ilayangudi', 'Kalayarkoil', 'Karaikudi', 'Manamadurai', 'Singampunari', 'Sivagangai', 'Thirupuvanam', 'Tiruppattur'],
    Tenkasi: ['Alangulam', 'Kadayanallur', 'Sankarankovil', 'Shencottai', 'Sivagiri', 'Tenkasi', 'Thiruvengadam', 'Veerakeralampudur'],
    Thanjavur: ['Budalur', 'Kumbakonam', 'Orathanadu', 'Papanasam', 'Pattukkottai', 'Peravurani', 'Thanjavur', 'Thiruvaiyaru', 'Thiruvidaimarudur'],
    Theni: ['Andipatti', 'Bodinayakanur', 'Periyakulam', 'Theni', 'Uthamapalayam'],
    Thoothukudi: ['Eral', 'Ettayapuram', 'Kayathar', 'Kovilpatti', 'Ottapidaram', 'Sathankulam', 'Srivaikuntam', 'Thoothukudi', 'Tiruchendur', 'Vilathikulam'],
    Tiruchirappalli: ['Lalgudi', 'Manachanallur', 'Manapparai', 'Marungapuri', 'Musiri', 'Srirangam', 'Thiruverumbur', 'Thottiyam', 'Thuraiyur', 'Tiruchirappalli East', 'Tiruchirappalli West'],
    Tirunelveli: ['Ambasamudram', 'Cheranmahadevi', 'Manur', 'Nanguneri', 'Palayamkottai', 'Radhapuram', 'Tirunelveli', 'Tisayanvilai'],
    Tirupathur: ['Ambur', 'Natrampalli', 'Tirupathur', 'Vaniyambadi'],
    Tiruppur: ['Avinashi', 'Dharapuram', 'Kangeyam', 'Madathukulam', 'Palladam', 'Tiruppur North', 'Tiruppur South', 'Udumalaipettai', 'Uthukuli'],
    Tiruvallur: ['Avadi', 'Gummidipoondi', 'Pallipattu', 'Ponneri', 'Poonamallee', 'R.K. Pet', 'Tiruttani', 'Tiruvallur', 'Uthukottai'],
    Tiruvannamalai: ['Arni', 'Chengam', 'Chetpet', 'Cheyyar', 'Jamunamarathur', 'Kalasapakkam', 'Kilpennathur', 'Polur', 'Thandrampattu', 'Tiruvannamalai', 'Vandavasi', 'Vembakkam'],
    Tiruvarur: ['Kodavasal', 'Koothanallur', 'Mannargudi', 'Muthupet', 'Nannilam', 'Needamangalam', 'Thiruthuraipoondi', 'Tiruvarur', 'Valangaiman'],
    Vellore: ['Anaicut', 'Gudiyatham', 'K.V. Kuppam', 'Katpadi', 'Pernambut', 'Vellore'],
    Viluppuram: ['Gingee', 'Kandachipuram', 'Marakkanam', 'Melmalaiyanur', 'Thiruvennainallur', 'Tindivanam', 'Vanur', 'Vikravandi', 'Viluppuram'],
    Virudhunagar: ['Aruppukottai', 'Kariapatti', 'Rajapalayam', 'Sattur', 'Sivakasi', 'Srivilliputhur', 'Tiruchuli', 'Vembakottai', 'Virudhunagar', 'Watrap']
  };

  const TALUK_TA = {
    Andimadam: 'ஆண்டிமடம்', Ariyalur: 'அரியலூர்', Sendurai: 'செந்துறை', Udayarpalayam: 'உடையார்பாளையம்',
    Chengalpattu: 'செங்கல்பட்டு', Cheyyur: 'செய்யூர்', Madurantakam: 'மதுராந்தகம்', Pallavaram: 'பல்லாவரம்',
    Tambaram: 'தாம்பரம்', Thiruporur: 'திருப்போரூர்', Tirukalukundram: 'திருக்கழுக்குன்றம்', Vandalur: 'வண்டலூர்',
    Alandur: 'ஆலந்தூர்', Ambattur: 'அம்பத்தூர்', Aminjikarai: 'அமைந்தகரை', Ayanavaram: 'அயனாவரம்',
    Egmore: 'எழும்பூர்', Guindy: 'கிண்டி', Madhavaram: 'மாதவரம்', Maduravoyal: 'மதுரவாயல்',
    Mambalam: 'மாம்பலம்', Mylapore: 'மயிலாப்பூர்', Perambur: 'பெரம்பூர்', Purasawalkam: 'புரசைவாக்கம்',
    Sholinganallur: 'சோழிங்கநல்லூர்', Tiruvottiyur: 'திருவொற்றியூர்', Tondiarpet: 'தண்டையார்பேட்டை', Velachery: 'வேளச்சேரி',
    Anaimalai: 'ஆனைமலை', Annur: 'அன்னூர்', 'Coimbatore North': 'கோயம்புத்தூர் வடக்கு', 'Coimbatore South': 'கோயம்புத்தூர் தெற்கு',
    Kinathukadavu: 'கிணத்துக்கடவு', Madukkarai: 'மதுக்கரை', Mettupalayam: 'மேட்டுப்பாளையம்', Perur: 'பேரூர்',
    Pollachi: 'பொள்ளாச்சி', Sulur: 'சூலூர்', Valparai: 'வால்பாறை',
    Bhuvanagiri: 'புவனகிரி', Chidambaram: 'சிதம்பரம்', Cuddalore: 'கடலூர்', Kattumannarkoil: 'காட்டுமன்னார்கோவில்',
    Kurinjipadi: 'குறிஞ்சிப்பாடி', Panruti: 'பண்ருட்டி', Srimushnam: 'ஸ்ரீமுஷ்ணம்', Tittakudi: 'திட்டக்குடி',
    Veppur: 'வேப்பூர்', Virudhachalam: 'விருத்தாசலம்',
    Dharmapuri: 'தருமபுரி', Harur: 'அரூர்', Karimangalam: 'காரிமங்கலம்', Nallampalli: 'நல்லம்பள்ளி',
    Palacode: 'பாலக்கோடு', Pappireddipatti: 'பாப்பிரெட்டிப்பட்டி', Pennagaram: 'பென்னாகரம்',
    Athoor: 'ஆத்தூர் (திண்டுக்கல்)', 'Dindigul East': 'திண்டுக்கல் கிழக்கு', 'Dindigul West': 'திண்டுக்கல் மேற்கு',
    Gujiliamparai: 'குஜிலியம்பாறை', Kodaikanal: 'கொடைக்கானல்', Natham: 'நத்தம்', Nilakottai: 'நிலக்கோட்டை',
    Oddanchatram: 'ஒட்டன்சத்திரம்', Palani: 'பழனி', Vedasandur: 'வேடசந்தூர்',
    Anthiyur: 'அந்தியூர்', Bhavani: 'பவானி', Erode: 'ஈரோடு', Gobichettipalayam: 'கோபிச்செட்டிபாளையம்',
    Kodumudi: 'கொடுமுடி', Modakurichi: 'மொடக்குறிச்சி', Nambiyur: 'நம்பியூர்', Perundurai: 'பெருந்துறை',
    Sathyamangalam: 'சத்தியமங்கலம்', Thalavadi: 'தாளவாடி',
    Chinnasalem: 'சின்னசேலம்', Kallakurichi: 'கள்ளக்குறிச்சி', 'Kalvarayan Hills': 'கல்வராயன் மலை',
    Sankarapuram: 'சங்கராபுரம்', Tirukkoyilur: 'திருக்கோவிலூர்', Ulundurpet: 'உளுந்தூர்பேட்டை',
    Kancheepuram: 'காஞ்சிபுரம்', Kundrathur: 'குன்றத்தூர்', Sriperumbudur: 'ஸ்ரீபெரும்புதூர்',
    Uthiramerur: 'உத்திரமேரூர்', Walajabad: 'வாலாஜாபாத்',
    Agastheeswaram: 'அகஸ்தீஸ்வரம்', Kalkulam: 'கல்குளம்', Killiyoor: 'கிள்ளியூர்',
    Thiruvattar: 'திருவட்டாறு', Thovalai: 'தோவாளை', Vilavancode: 'விளவங்கோடு',
    Aravakurichi: 'அரவக்குறிச்சி', Kadavur: 'கடவூர்', Karur: 'கரூர்', Krishnarayapuram: 'கிருஷ்ணராயபுரம்',
    Kulithalai: 'குளித்தலை', Manmangalam: 'மண்மங்கலம்', Pugalur: 'புகளூர்',
    Anchetty: 'அஞ்செட்டி', Bargur: 'பர்கூர்', Denkanikottai: 'தேன்கனிக்கோட்டை', Hosur: 'ஓசூர்',
    Krishnagiri: 'கிருஷ்ணகிரி', Pochampalli: 'போச்சம்பள்ளி', Shoolagiri: 'சூளகிரி', Uthangarai: 'ஊத்தங்கரை',
    Kalligudi: 'கள்ளிக்குடி', 'Madurai East': 'மதுரை கிழக்கு', 'Madurai North': 'மதுரை வடக்கு',
    'Madurai South': 'மதுரை தெற்கு', 'Madurai West': 'மதுரை மேற்கு', Melur: 'மேலூர்',
    Peraiyur: 'பேரையூர்', Thirumangalam: 'திருமங்கலம்', Thiruparankundram: 'திருப்பரங்குன்றம்',
    Usilampatti: 'உசிலம்பட்டி', Vadipatti: 'வாடிப்பட்டி',
    Kuthalam: 'குத்தாலம்', Mayiladuthurai: 'மயிலாடுதுறை', Sirkazhi: 'சீர்காழி', Tharangambadi: 'தரங்கம்பாடி',
    Kilvelur: 'கீழ்வேளூர்', Nagapattinam: 'நாகப்பட்டினம்', Thirukkuvalai: 'திருக்குவளை', Vedaranyam: 'வேதாரண்யம்',
    'Kolli Hills': 'கொல்லிமலை', Kumarapalayam: 'குமாரபாளையம்', Mohanur: 'மோகனூர்', Namakkal: 'நாமக்கல்',
    'Paramathi Velur': 'பரமத்தி வேலூர்', Rasipuram: 'ராசிபுரம்', Sendamangalam: 'சேந்தமங்கலம்', Tiruchengode: 'திருச்செங்கோடு',
    Coonoor: 'குன்னூர்', Gudalur: 'கூடலூர்', Kotagiri: 'கோத்தகிரி', Kundah: 'குந்தா',
    Pandalur: 'பந்தலூர்', 'Udhagamandalam (Ooty)': 'உதகமண்டலம் (ஊட்டி)',
    Alathur: 'ஆலத்தூர்', Kunnam: 'குன்னம்', Perambalur: 'பெரம்பலூர்', Veppanthattai: 'வேப்பந்தட்டை',
    Alangudi: 'ஆலங்குடி', Aranthangi: 'அறந்தாங்கி', Avudaiyarkoil: 'ஆவுடையார்கோவில்', Gandarvakottai: 'கந்தர்வகோட்டை',
    Iluppur: 'இலுப்பூர்', Karambakudi: 'கரம்பக்குடி', Kulathur: 'குளத்தூர்', Manamelkudi: 'மணமேல்குடி',
    Ponnamaravathi: 'பொன்னமராவதி', Pudukkottai: 'புதுக்கோட்டை', Thirumayam: 'திருமயம்', Viralimalai: 'விராலிமலை',
    Kadaladi: 'கடலாடி', Kamuthi: 'கமுதி', Kilakarai: 'கீழக்கரை', Mudukulathur: 'முதுகுளத்தூர்',
    Paramakudi: 'பரமக்குடி', Rajasingamangalam: 'ராஜசிங்கமங்கலம்', Ramanathapuram: 'ராமநாதபுரம்',
    Rameswaram: 'ராமேஸ்வரம்', Tiruvadanai: 'திருவாடானை',
    Arakkonam: 'அரக்கோணம்', Arcot: 'ஆற்காடு', Nemili: 'நெமிலி', Ranipet: 'ராணிப்பேட்டை',
    Sholinghur: 'சோளிங்கர்', Walajah: 'வாலாஜா',
    Attur: 'ஆத்தூர்', Edappadi: 'எடப்பாடி', Gangavalli: 'கெங்கவல்லி', Kadayampatti: 'காடையாம்பட்டி',
    Mettur: 'மேட்டூர்', Omalur: 'ஓமலூர்', Pethanaickenpalayam: 'பெத்தநாயக்கன்பாளையம்', Salem: 'சேலம்',
    'Salem South': 'சேலம் தெற்கு', 'Salem West': 'சேலம் மேற்கு', Sankari: 'சங்ககிரி', Thalaivasal: 'தலைவாசல்',
    Vazhapadi: 'வாழப்பாடி', Yercaud: 'ஏற்காடு',
    Devakottai: 'தேவகோட்டை', Ilayangudi: 'இளையான்குடி', Kalayarkoil: 'காளையார்கோவில்', Karaikudi: 'காரைக்குடி',
    Manamadurai: 'மானாமதுரை', Singampunari: 'சிங்கம்புணரி', Sivagangai: 'சிவகங்கை',
    Thirupuvanam: 'திருப்புவனம்', Tiruppattur: 'திருப்பத்தூர் (சிவகங்கை)',
    Alangulam: 'ஆலங்குளம்', Kadayanallur: 'கடையநல்லூர்', Sankarankovil: 'சங்கரன்கோவில்', Shencottai: 'செங்கோட்டை',
    Sivagiri: 'சிவகிரி', Tenkasi: 'தென்காசி', Thiruvengadam: 'திருவேங்கடம்', Veerakeralampudur: 'வீரகேரளம்புதூர்',
    Budalur: 'பூதலூர்', Kumbakonam: 'கும்பகோணம்', Orathanadu: 'ஒரத்தநாடு', Papanasam: 'பாபநாசம்',
    Pattukkottai: 'பட்டுக்கோட்டை', Peravurani: 'பேராவூரணி', Thanjavur: 'தஞ்சாவூர்',
    Thiruvaiyaru: 'திருவையாறு', Thiruvidaimarudur: 'திருவிடைமருதூர்',
    Andipatti: 'ஆண்டிப்பட்டி', Bodinayakanur: 'போடிநாயக்கனூர்', Periyakulam: 'பெரியகுளம்',
    Theni: 'தேனி', Uthamapalayam: 'உத்தமபாளையம்',
    Eral: 'ஏரல்', Ettayapuram: 'எட்டயபுரம்', Kayathar: 'கயத்தாறு', Kovilpatti: 'கோவில்பட்டி',
    Ottapidaram: 'ஓட்டப்பிடாரம்', Sathankulam: 'சாத்தான்குளம்', Srivaikuntam: 'ஸ்ரீவைகுண்டம்',
    Thoothukudi: 'தூத்துக்குடி', Tiruchendur: 'திருச்செந்தூர்', Vilathikulam: 'விளாத்திகுளம்',
    Lalgudi: 'லால்குடி', Manachanallur: 'மண்ணச்சநல்லூர்', Manapparai: 'மணப்பாறை', Marungapuri: 'மருங்காபுரி',
    Musiri: 'முசிறி', Srirangam: 'ஸ்ரீரங்கம்', Thiruverumbur: 'திருவெறும்பூர்', Thottiyam: 'தொட்டியம்',
    Thuraiyur: 'துறையூர்', 'Tiruchirappalli East': 'திருச்சிராப்பள்ளி கிழக்கு', 'Tiruchirappalli West': 'திருச்சிராப்பள்ளி மேற்கு',
    Ambasamudram: 'அம்பாசமுத்திரம்', Cheranmahadevi: 'சேரன்மகாதேவி', Manur: 'மானூர்', Nanguneri: 'நாங்குநேரி',
    Palayamkottai: 'பாளையங்கோட்டை', Radhapuram: 'ராதாபுரம்', Tirunelveli: 'திருநெல்வேலி', Tisayanvilai: 'திசையன்விளை',
    Ambur: 'ஆம்பூர்', Natrampalli: 'நாட்றம்பள்ளி', Tirupathur: 'திருப்பத்தூர்', Vaniyambadi: 'வாணியம்பாடி',
    Avinashi: 'அவிநாசி', Dharapuram: 'தாராபுரம்', Kangeyam: 'காங்கேயம்', Madathukulam: 'மடத்துக்குளம்',
    Palladam: 'பல்லடம்', 'Tiruppur North': 'திருப்பூர் வடக்கு', 'Tiruppur South': 'திருப்பூர் தெற்கு',
    Udumalaipettai: 'உடுமலைப்பேட்டை', Uthukuli: 'ஊத்துக்குளி',
    Avadi: 'ஆவடி', Gummidipoondi: 'கும்மிடிப்பூண்டி', Pallipattu: 'பள்ளிப்பட்டு', Ponneri: 'பொன்னேரி',
    Poonamallee: 'பூந்தமல்லி', 'R.K. Pet': 'ஆர்.கே. பேட்டை', Tiruttani: 'திருத்தணி',
    Tiruvallur: 'திருவள்ளூர்', Uthukottai: 'ஊத்துக்கோட்டை',
    Arni: 'ஆரணி', Chengam: 'செங்கம்', Chetpet: 'சேத்துப்பட்டு', Cheyyar: 'செய்யாறு',
    Jamunamarathur: 'ஜமுனாமரத்தூர்', Kalasapakkam: 'கலசப்பாக்கம்', Kilpennathur: 'கீழ்பென்னாத்தூர்',
    Polur: 'போளூர்', Thandrampattu: 'தண்டராம்பட்டு', Tiruvannamalai: 'திருவண்ணாமலை',
    Vandavasi: 'வந்தவாசி', Vembakkam: 'வெம்பாக்கம்',
    Kodavasal: 'குடவாசல்', Koothanallur: 'கூத்தாநல்லூர்', Mannargudi: 'மன்னார்குடி', Muthupet: 'முத்துப்பேட்டை',
    Nannilam: 'நன்னிலம்', Needamangalam: 'நீடாமங்கலம்', Thiruthuraipoondi: 'திருத்துறைப்பூண்டி',
    Tiruvarur: 'திருவாரூர்', Valangaiman: 'வலங்கைமான்',
    Anaicut: 'அணைக்கட்டு', Gudiyatham: 'குடியாத்தம்', 'K.V. Kuppam': 'கே.வி. குப்பம்',
    Katpadi: 'காட்பாடி', Pernambut: 'பேர்ணாம்பட்டு', Vellore: 'வேலூர்',
    Gingee: 'செஞ்சி', Kandachipuram: 'கண்டாச்சிபுரம்', Marakkanam: 'மரக்காணம்', Melmalaiyanur: 'மேல்மலையனூர்',
    Thiruvennainallur: 'திருவெண்ணெய்நல்லூர்', Tindivanam: 'திண்டிவனம்', Vanur: 'வானூர்',
    Vikravandi: 'விக்கிரவாண்டி', Viluppuram: 'விழுப்புரம்',
    Aruppukottai: 'அருப்புக்கோட்டை', Kariapatti: 'காரியாபட்டி', Rajapalayam: 'ராஜபாளையம்',
    Sattur: 'சாத்தூர்', Sivakasi: 'சிவகாசி', Srivilliputhur: 'ஸ்ரீவில்லிபுத்தூர்',
    Tiruchuli: 'திருச்சுழி', Vembakottai: 'வெம்பக்கோட்டை', Virudhunagar: 'விருதுநகர்', Watrap: 'வத்திராயிருப்பு'
  };

  function getTalukLabel(enName, lang = 'en') {
    if (lang === 'ta' && TALUK_TA[enName]) {
      return TALUK_TA[enName];
    }
    return enName;
  }

  // District-wise specific Nagarams / Ondriyams / Pagudhis / Kilais
  const DISTRICT_SPECIFIC_AREAS = {
    'South Chennai': {
      pagudhi: ['Adyar', 'Velachery', 'Guindy', 'Saidapet', 'Mylapore', 'T. Nagar', 'Sholinganallur', 'Thiruvanmiyur'],
      nagaram: ['Adyar Zone', 'Velachery Zone', 'Sholinganallur Zone', 'Alandur Zone'],
      ondriyam: ['South Chennai Union', 'Guindy Block', 'Sholinganallur Block'],
      kilai: ['Thiruvanmiyur', 'Besant Nagar', 'Taramani', 'Pallikaranai', 'Medavakkam', 'Kotturpuram', 'Nandanam', 'West Mambalam']
    },
    'South Chennai East': {
      pagudhi: ['Mylapore', 'Triplicane', 'Chepauk', 'Royapettah', 'Alwarpet', 'Mandaveli', 'Santhome', 'R.A. Puram'],
      nagaram: ['Mylapore Zone', 'Triplicane Zone', 'Teynampet Zone'],
      ondriyam: ['Mylapore Block', 'Triplicane Block'],
      kilai: ['Marina', 'Foreshore Estate', 'Luz', 'Gopalapuram', 'Karpagam Avenue', 'Kottivakkam', 'Neelankarai']
    },
    'Central Chennai': {
      pagudhi: ['Anna Nagar', 'Egmore', 'Kilpauk', 'Nungambakkam', 'Kodambakkam', 'Vadapalani', 'Aminjikarai', 'Chetpet'],
      nagaram: ['Anna Nagar Zone', 'Kodambakkam Zone', 'Teynampet Zone'],
      ondriyam: ['Egmore Block', 'Anna Nagar Block', 'Kodambakkam Block'],
      kilai: ['Shenoy Nagar', 'Arumbakkam', 'Choolaimedu', 'Ashok Nagar', 'K.K. Nagar', 'Virugambakkam', 'Saligramam']
    },
    Vadachennai: {
      pagudhi: ['Royapuram', 'Tondiarpet', 'Tiruvottiyur', 'Perambur', 'Vyasarpadi', 'Washermanpet', 'R.K. Nagar', 'Manali'],
      nagaram: ['Royapuram Zone', 'Tondiarpet Zone', 'Tiruvottiyur Zone', 'Manali Zone'],
      ondriyam: ['Tondiarpet Block', 'Tiruvottiyur Block', 'Perambur Block'],
      kilai: ['Kasimedu', 'Ennore', 'Korukkupet', 'Moolakadai', 'Ernavoor', 'Wimco Nagar', 'Mint']
    },
    'Vadachennai west': {
      pagudhi: ['Ambattur', 'Madhavaram', 'Kolathur', 'Villivakkam', 'Ayanavaram', 'Avadi', 'Puzhal', 'Red Hills'],
      nagaram: ['Ambattur Zone', 'Madhavaram Zone', 'Avadi Corporation'],
      ondriyam: ['Ambattur Block', 'Madhavaram Block', 'Puzhal Block'],
      kilai: ['Korattur', 'Mogappair', 'Padi', 'Retteri', 'Periyar Nagar', 'MKB Nagar', 'Surapet']
    },
    'Chennai Puranagar': {
      pagudhi: ['Tambaram', 'Pallavaram', 'Chromepet', 'Porur', 'Poonamallee', 'Kundrathur', 'Guduvanchery', 'Vandalur'],
      nagaram: ['Tambaram Corporation', 'Pallavaram', 'Pammal', 'Anakaputhur', 'Kundrathur', 'Nandivaram-Guduvancheri'],
      ondriyam: ['St. Thomas Mount Block', 'Kundrathur Block', 'Kattankulathur Block'],
      kilai: ['Selaiyur', 'Chitlapakkam', 'Sembakkam', 'Perungalathur', 'Urapakkam', 'Madambakkam', 'Mangadu']
    },
    'Thiruvallur South': {
      pagudhi: ['Poonamallee', 'Avadi', 'Thiruverkadu', 'Thirumazhisai', 'Maduravoyal'],
      nagaram: ['Avadi Corporation', 'Poonamallee', 'Thiruverkadu', 'Thirumazhisai'],
      ondriyam: ['Poonamallee Block', 'Villivakkam Block', 'Kadambathur Block'],
      kilai: ['Kattupakkam', 'Iyyappanthangal', 'Kumananchavadi', 'Nazarathpet', 'Pattabiram']
    },
    'Thiruvallur West': {
      pagudhi: ['Tiruttani', 'Tiruvallur', 'Pallipattu', 'R.K. Pet', 'Ponneri', 'Gummidipoondi', 'Uthukottai'],
      nagaram: ['Tiruvallur', 'Tiruttani', 'Ponneri', 'Gummidipoondi', 'Pallipattu'],
      ondriyam: ['Tiruvallur Block', 'Tiruttani Block', 'Pallipattu Block', 'R.K. Pet Block', 'Poondi Block', 'Ellapuram Block', 'Minjur Block'],
      kilai: ['Kakkalur', 'Manavalanagar', 'Periyapalayam', 'Arani', 'Sholavaram', 'Pazhaverkadu']
    },
    Chengalpattu: {
      pagudhi: ['Chengalpattu', 'Madurantakam', 'Thiruporur', 'Tirukalukundram', 'Cheyyur', 'Maraimalai Nagar'],
      nagaram: ['Chengalpattu', 'Maraimalai Nagar', 'Madurantakam', 'Thiruporur', 'Tirukalukundram', 'Mahabalipuram', 'Acharapakkam'],
      ondriyam: ['Kattankulathur Block', 'Thiruporur Block', 'Tirukalukundram Block', 'Madurantakam Block', 'Chithamur Block', 'Lathur Block', 'Acharapakkam Block'],
      kilai: ['Singaperumal Koil', 'Kelambakkam', 'Kovalam', 'Padalam', 'Karunguzhi', 'Melmaruvathur']
    },
    Kancheepuram: {
      pagudhi: ['Kancheepuram', 'Sriperumbudur', 'Uthiramerur', 'Walajabad', 'Kundrathur'],
      nagaram: ['Kancheepuram Corporation', 'Sriperumbudur', 'Walajabad', 'Uthiramerur'],
      ondriyam: ['Kancheepuram Block', 'Walajabad Block', 'Uthiramerur Block', 'Sriperumbudur Block'],
      kilai: ['Enathur', 'Orikkai', 'Sunguvarchatram', 'Oragadam', 'Salavakkam']
    },
    Cuddalore: {
      pagudhi: ['Cuddalore', 'Chidambaram', 'Panruti', 'Virudhachalam', 'Neyveli', 'Kurinjipadi', 'Bhuvanagiri', 'Tittakudi'],
      nagaram: ['Cuddalore Corporation', 'Chidambaram', 'Panruti', 'Virudhachalam', 'Nellikuppam', 'Tittakudi', 'Bhuvanagiri', 'Kurinjipadi'],
      ondriyam: ['Cuddalore Block', 'Panruti Block', 'Kurinjipadi Block', 'Annagramam Block', 'Parangipettai Block', 'Keerapalayam Block', 'Melbhuvanagiri Block', 'Kammapuram Block', 'Mangalur Block', 'Nallur Block', 'Srimushnam Block', 'Kumaratchi Block', 'Kattumannarkoil Block'],
      kilai: ['Neyveli Township', 'Vadalur', 'Parangipettai', 'Annamalai Nagar', 'Pennadam', 'Sethiyathope']
    },
    Coimbatore: {
      pagudhi: ['Gandhipuram', 'RS Puram', 'Peelamedu', 'Saibaba Colony', 'Thudiyalur', 'Saravanampatti', 'Mettupalayam', 'Annur'],
      nagaram: ['Coimbatore Corporation', 'Mettupalayam', 'Karamadai', 'Annur', 'Periyanaickenpalayam', 'Sarcarsamakulam'],
      ondriyam: ['Periyanaickenpalayam Block', 'Sarcarsamakulam Block', 'Karamadai Block', 'Annur Block'],
      kilai: ['Kavundampalayam', 'Vadavalli', 'Kalapatti', 'Kovilpalayam', 'Sirumugai']
    },
    'Coimbatore South': {
      pagudhi: ['Singanallur', 'Ukkadam', 'Kuniyamuthur', 'Pollachi', 'Sulur', 'Kinathukadavu', 'Madukkarai', 'Valparai', 'Perur'],
      nagaram: ['Pollachi', 'Valparai', 'Sulur', 'Kinathukadavu', 'Madukkarai', 'Perur', 'Anaimalai'],
      ondriyam: ['Pollachi North Block', 'Pollachi South Block', 'Sulur Block', 'Sultanpet Block', 'Kinathukadavu Block', 'Madukkarai Block', 'Thondamuthur Block', 'Anaimalai Block'],
      kilai: ['Sundarapuram', 'Podanur', 'Ondipudur', 'Irugur', 'Negamam', 'Vettaikaranpudur']
    },
    Vellore: {
      pagudhi: ['Vellore', 'Katpadi', 'Gudiyatham', 'Anaicut', 'Pernambut', 'K.V. Kuppam'],
      nagaram: ['Vellore Corporation', 'Gudiyatham', 'Pernambut', 'Katpadi', 'Pallikonda', 'Odugathur'],
      ondriyam: ['Vellore Block', 'Katpadi Block', 'Gudiyatham Block', 'Anaicut Block', 'K.V. Kuppam Block', 'Pernambut Block', 'Kaniyambadi Block'],
      kilai: ['Sathuvachari', 'Bagayam', 'Thorapadi', 'Virinchipuram', 'Latheri']
    },
    Tirupathur: {
      pagudhi: ['Tirupathur', 'Vaniyambadi', 'Ambur', 'Natrampalli', 'Jolarpet'],
      nagaram: ['Tirupathur', 'Vaniyambadi', 'Ambur', 'Jolarpet', 'Natrampalli'],
      ondriyam: ['Tirupathur Block', 'Kandili Block', 'Jolarpet Block', 'Natrampalli Block', 'Alangayam Block', 'Madhanur Block'],
      kilai: ['Yelagiri Hills', 'Alangayam', 'Madhanur', 'Pachur', 'Udayendiram']
    },
    Ranipet: {
      pagudhi: ['Ranipet', 'Walajah', 'Arakkonam', 'Arcot', 'Sholinghur', 'Nemili'],
      nagaram: ['Ranipet', 'Arcot', 'Arakkonam', 'Walajapet', 'Melvisharam', 'Sholinghur'],
      ondriyam: ['Walajah Block', 'Arcot Block', 'Arakkonam Block', 'Nemili Block', 'Sholinghur Block', 'Kaveripakkam Block', 'Timiri Block'],
      kilai: ['SIPCOT Ranipet', 'Kaveripakkam', 'Timiri', 'Kalavai', 'Banavaram']
    },
    Theni: {
      pagudhi: ['Theni', 'Periyakulam', 'Bodinayakanur', 'Uthamapalayam', 'Andipatti'],
      nagaram: ['Theni-Allinagaram', 'Periyakulam', 'Bodinayakanur', 'Cumbum', 'Chinnamanur', 'Gudalur'],
      ondriyam: ['Theni Block', 'Periyakulam Block', 'Bodinayakanur Block', 'Andipatti Block', 'Chinnamanur Block', 'Uthamapalayam Block', 'Cumbum Block', 'K. Myladumparai Block'],
      kilai: ['Veerapandi', 'Devadanapatti', 'Kombai', 'Thevaram', 'Bodi', 'Mayiladumparai']
    },
    Viluppuram: {
      pagudhi: ['Viluppuram', 'Tindivanam', 'Gingee', 'Vikravandi', 'Vanur', 'Marakkanam', 'Melmalaiyanur', 'Thiruvennainallur'],
      nagaram: ['Viluppuram', 'Tindivanam', 'Gingee', 'Vikravandi', 'Marakkanam', 'Valavanur', 'Ananthapuram'],
      ondriyam: ['Koliyanur Block', 'Kanai Block', 'Vikravandi Block', 'Olakkur Block', 'Mailam Block', 'Vanur Block', 'Marakkanam Block', 'Gingee Block', 'Vallam Block', 'Melmalaiyanur Block', 'Mugaiyur Block', 'Thiruvennainallur Block', 'Kandamangalam Block'],
      kilai: ['Auroville', 'Mailam', 'Mundiyampakkam', 'Valavanur', 'Kottakuppam']
    },
    Pudhucherry: {
      pagudhi: ['Puducherry', 'Oulgaret', 'Villianur', 'Bahour', 'Ariyankuppam', 'Karaikal', 'Mahe', 'Yanam'],
      nagaram: ['Puducherry Municipality', 'Oulgaret Municipality', 'Karaikal Municipality', 'Mahe Municipality', 'Yanam Municipality'],
      ondriyam: ['Villianur Block', 'Ariyankuppam Block', 'Bahour Block', 'Mannadipet Block', 'Nettapakkam Block', 'Karaikal Block'],
      kilai: ['Lawspet', 'Muthialpet', 'Mudaliarpet', 'Reddiarpalayam', 'Kalapet', 'Kirumampakkam']
    },
    Perambalur: {
      pagudhi: ['Perambalur', 'Kunnam', 'Alathur', 'Veppanthattai'],
      nagaram: ['Perambalur', 'Arumbavur', 'Kurumbalur', 'Labbaikudikadu', 'Poolambadi'],
      ondriyam: ['Perambalur Block', 'Veppanthattai Block', 'Veppur Block', 'Alathur Block'],
      kilai: ['Siruvachur', 'Esanai', 'Chettikulam', 'Padalur', 'Kaikalathur']
    },
    Tiruchirappalli: {
      pagudhi: ['Srirangam', 'Thillai Nagar', 'Woraiyur', 'Lalgudi', 'Manapparai', 'Musiri', 'Thuraiyur', 'Thiruverumbur', 'Manachanallur'],
      nagaram: ['Tiruchirappalli Corporation', 'Lalgudi', 'Manapparai', 'Thuraiyur', 'Musiri', 'Thuvakudi', 'Manachanallur'],
      ondriyam: ['Andhanallur Block', 'Manikandam Block', 'Thiruverumbur Block', 'Lalgudi Block', 'Pullambadi Block', 'Manachanallur Block', 'Musiri Block', 'Thottiyam Block', 'Thuraiyur Block', 'Uppiliyapuram Block', 'Manapparai Block', 'Vaiyampatti Block', 'Marungapuri Block', 'Tathaiyangarpet Block'],
      kilai: ['Golden Rock', 'Ariyamangalam', 'K.K. Nagar', 'Cantonment', 'Samayapuram', 'Kallikudi']
    },
    Thanjavur: {
      pagudhi: ['Thanjavur', 'Kumbakonam', 'Pattukkottai', 'Orathanadu', 'Papanasam', 'Thiruvaiyaru', 'Thiruvidaimarudur', 'Peravurani'],
      nagaram: ['Thanjavur Corporation', 'Kumbakonam Corporation', 'Pattukkottai', 'Orathanadu', 'Papanasam', 'Thiruvaiyaru', 'Adirampattinam'],
      ondriyam: ['Thanjavur Block', 'Budalur Block', 'Thiruvaiyaru Block', 'Orathanadu Block', 'Thiruvonam Block', 'Papanasam Block', 'Ammapettai Block', 'Kumbakonam Block', 'Thiruvidaimarudur Block', 'Thiruppanandal Block', 'Pattukkottai Block', 'Madukkur Block', 'Peravurani Block', 'Sethubavachatram Block'],
      kilai: ['Vallam', 'Swamimalai', 'Darasuram', 'Ayyampettai', 'Madukkur', 'Adirampattinam']
    },
    Karur: {
      pagudhi: ['Karur', 'Kulithalai', 'Aravakurichi', 'Krishnarayapuram', 'Manmangalam', 'Kadavur', 'Pugalur'],
      nagaram: ['Karur Corporation', 'Kulithalai', 'Pugalur', 'Pallapatti', 'Aravakurichi'],
      ondriyam: ['Karur Block', 'Thanthoni Block', 'Aravakurichi Block', 'K. Paramathi Block', 'Kulithalai Block', 'Krishnarayapuram Block', 'Kadavur Block', 'Thogamalai Block'],
      kilai: ['Vengamedu', 'Pasupathipalayam', 'Inam Karur', 'Velayuthampalayam', 'Thogamalai']
    },
    'Namakkal east': {
      pagudhi: ['Namakkal', 'Rasipuram', 'Sendamangalam', 'Kolli Hills', 'Mohanur'],
      nagaram: ['Namakkal Corporation', 'Rasipuram', 'Sendamangalam', 'Mohanur', 'Namagiripettai'],
      ondriyam: ['Namakkal Block', 'Erumapatti Block', 'Mohanur Block', 'Sendamangalam Block', 'Puduchatram Block', 'Rasipuram Block', 'Vennandur Block', 'Namagiripettai Block', 'Kolli Hills Block'],
      kilai: ['Vennandur', 'Erumapatti', 'Belukurichi', 'Semmedu', 'Puduchatram']
    },
    'Namakkal west/kumarapalayam': {
      pagudhi: ['Tiruchengode', 'Kumarapalayam', 'Paramathi Velur', 'Pallipalayam'],
      nagaram: ['Tiruchengode', 'Kumarapalayam', 'Pallipalayam', 'Paramathi Velur'],
      ondriyam: ['Tiruchengode Block', 'Elachipalayam Block', 'Mallasamudram Block', 'Pallipalayam Block', 'Paramathi Block', 'Kabilarmalai Block'],
      kilai: ['Mallasamudram', 'Elachipalayam', 'Kabilarmalai', 'Jedarpalayam', 'Sankari Road']
    },
    Dharmapuri: {
      pagudhi: ['Dharmapuri', 'Harur', 'Pappireddipatti', 'Pennagaram', 'Palacode', 'Karimangalam', 'Nallampalli'],
      nagaram: ['Dharmapuri', 'Harur', 'Palacode', 'Pennagaram', 'Karimangalam', 'Pappireddipatti'],
      ondriyam: ['Dharmapuri Block', 'Nallampalli Block', 'Pennagaram Block', 'Eriyur Block', 'Palacode Block', 'Karimangalam Block', 'Harur Block', 'Morappur Block', 'Pappireddipatti Block', 'Kadathur Block'],
      kilai: ['Hogenakkal', 'Morappur', 'Kadathur', 'Kambainallur', 'Marandahalli']
    },
    Krishnagiri: {
      pagudhi: ['Krishnagiri', 'Pochampalli', 'Uthangarai', 'Bargur', 'Kaveripattinam'],
      nagaram: ['Krishnagiri', 'Bargur', 'Uthangarai', 'Kaveripattinam', 'Pochampalli'],
      ondriyam: ['Krishnagiri Block', 'Kaveripattinam Block', 'Bargur Block', 'Mathur Block', 'Uthangarai Block'],
      kilai: ['Rayakottai', 'Mathur', 'Singarapettai', 'Samalpatti', 'Paiyur']
    },
    Hosur: {
      pagudhi: ['Hosur', 'Denkanikottai', 'Shoolagiri', 'Anchetty', 'Kelamangalam'],
      nagaram: ['Hosur Corporation', 'Denkanikottai', 'Shoolagiri', 'Kelamangalam'],
      ondriyam: ['Hosur Block', 'Shoolagiri Block', 'Kelamangalam Block', 'Thally Block'],
      kilai: ['Bagalur', 'Mathigiri', 'Zuzuvadi', 'Thally', 'Berigai']
    },
    'Salem East': {
      pagudhi: ['Attur', 'Vazhapadi', 'Gangavalli', 'Pethanaickenpalayam', 'Thalaivasal', 'Yercaud', 'Ammapet'],
      nagaram: ['Attur', 'Narasingapuram', 'Vazhapadi', 'Gangavalli', 'Thammampatti', 'Pethanaickenpalayam'],
      ondriyam: ['Attur Block', 'Pethanaickenpalayam Block', 'Thalaivasal Block', 'Gangavalli Block', 'Vazhapadi Block', 'Ayothiapattinam Block', 'Yercaud Block'],
      kilai: ['Ayothiapattinam', 'Thammampatti', 'Karumandurai', 'Veeraganur', 'Hasthampatti']
    },
    'Salem West': {
      pagudhi: ['Salem', 'Mettur', 'Omalur', 'Sankari', 'Edappadi', 'Kadayampatti', 'Suramangalam'],
      nagaram: ['Salem Corporation', 'Mettur', 'Edappadi', 'Sankari', 'Omalur', 'Jalakandapuram'],
      ondriyam: ['Salem Block', 'Panamarathupatti Block', 'Veerapandi Block', 'Omalur Block', 'Kadayampatti Block', 'Tharamangalam Block', 'Mettur Block', 'Mecheri Block', 'Kolathur Block', 'Nangavalli Block', 'Sankari Block', 'MacDonald Choultry Block', 'Edappadi Block', 'Konganapuram Block'],
      kilai: ['Fairlands', 'Alagapuram', 'Jalakandapuram', 'Tharamangalam', 'Mecheri']
    },
    Erode: {
      pagudhi: ['Erode', 'Perundurai', 'Gobichettipalayam', 'Bhavani', 'Sathyamangalam', 'Anthiyur', 'Kodumudi', 'Modakurichi'],
      nagaram: ['Erode Corporation', 'Gobichettipalayam', 'Bhavani', 'Sathyamangalam', 'Perundurai', 'Punjaipuliampatti', 'Kodumudi', 'Anthiyur'],
      ondriyam: ['Erode Block', 'Modakurichi Block', 'Kodumudi Block', 'Perundurai Block', 'Chennimalai Block', 'Bhavani Block', 'Ammapet Block', 'Anthiyur Block', 'Gobichettipalayam Block', 'Nambiyur Block', 'T.N. Palayam Block', 'Sathyamangalam Block', 'Bhavanisagar Block', 'Thalavadi Block'],
      kilai: ['Chithode', 'Chennimalai', 'Kanjikoil', 'Kavindapadi', 'Bhavanisagar']
    },
    Dindigul: {
      pagudhi: ['Dindigul', 'Palani', 'Oddanchatram', 'Vedasandur', 'Natham', 'Nilakottai', 'Kodaikanal', 'Athoor'],
      nagaram: ['Dindigul Corporation', 'Palani', 'Oddanchatram', 'Kodaikanal', 'Nilakottai', 'Vedasandur', 'Natham', 'Batlagundu'],
      ondriyam: ['Dindigul Block', 'Athoor Block', 'Reddiarchatram Block', 'Sanarpatti Block', 'Nilakottai Block', 'Batlagundu Block', 'Palani Block', 'Thoppampatti Block', 'Oddanchatram Block', 'Vedasandur Block', 'Vadamadurai Block', 'Guziliamparai Block', 'Natham Block', 'Kodaikanal Block'],
      kilai: ['Chinnalapatti', 'Batlagundu', 'Ayakudi', 'Vadamadurai', 'Sempatti']
    },
    Madurai: {
      pagudhi: ['Anna Nagar', 'KK Nagar', 'Melur', 'Thirumangalam', 'Usilampatti', 'Vadipatti', 'Peraiyur', 'Thiruparankundram', 'Kalligudi'],
      nagaram: ['Madurai Corporation', 'Melur', 'Thirumangalam', 'Usilampatti', 'Thiruparankundram', 'Sholavandan', 'Vadipatti'],
      ondriyam: ['Madurai East Block', 'Madurai West Block', 'Thiruparankundram Block', 'Melur Block', 'Kottampatti Block', 'Vadipatti Block', 'Alanganallur Block', 'Thirumangalam Block', 'Kalligudi Block', 'Usilampatti Block', 'Chellampatti Block', 'Sedapatti Block', 'T. Kallupatti Block'],
      kilai: ['Simmakkal', 'Sellur', 'Goripalayam', 'Tallakulam', 'Alanganallur', 'T. Kallupatti']
    },
    Kanniyakumari: {
      pagudhi: ['Nagercoil', 'Agastheeswaram', 'Kalkulam', 'Vilavancode', 'Thovalai', 'Killiyoor', 'Thiruvattar'],
      nagaram: ['Nagercoil Corporation', 'Padmanabhapuram', 'Kuzhithurai', 'Colachel', 'Marthandam', 'Kanyakumari'],
      ondriyam: ['Agastheeswaram Block', 'Rajakkamangalam Block', 'Thovalai Block', 'Kurunthencode Block', 'Thuckalay Block', 'Thiruvattar Block', 'Killiyoor Block', 'Melpuram Block', 'Munchirai Block'],
      kilai: ['Thuckalay', 'Suchindram', 'Boothapandi', 'Karungal', 'Arumanai']
    },
    Nagapattinam: {
      pagudhi: ['Nagapattinam', 'Kilvelur', 'Thirukkuvalai', 'Vedaranyam'],
      nagaram: ['Nagapattinam', 'Vedaranyam', 'Kilvelur', 'Velankanni', 'Thittacheri'],
      ondriyam: ['Nagapattinam Block', 'Thirumarugal Block', 'Kilvelur Block', 'Keelaiyur Block', 'Thalainayar Block', 'Vedaranyam Block'],
      kilai: ['Velankanni', 'Nagore', 'Thirumarugal', 'Kodiakkarai', 'Thalainayar']
    },
    Mayiladuthurai: {
      pagudhi: ['Mayiladuthurai', 'Sirkazhi', 'Kuthalam', 'Tharangambadi'],
      nagaram: ['Mayiladuthurai', 'Sirkazhi', 'Kuthalam', 'Tharangambadi', 'Vaitheeswarankoil'],
      ondriyam: ['Mayiladuthurai Block', 'Sembanarkoil Block', 'Kuthalam Block', 'Sirkazhi Block', 'Kollidam Block'],
      kilai: ['Poompuhar', 'Sembanarkoil', 'Vaitheeswarankoil', 'Porayar', 'Kollidam']
    },
    Pudukkottai: {
      pagudhi: ['Pudukkottai', 'Aranthangi', 'Alangudi', 'Gandarvakottai', 'Iluppur', 'Thirumayam', 'Viralimalai', 'Ponnamaravathi'],
      nagaram: ['Pudukkottai Corporation', 'Aranthangi', 'Alangudi', 'Iluppur', 'Ponnamaravathi', 'Keeranur'],
      ondriyam: ['Pudukkottai Block', 'Thiruvappur Block', 'Annavasal Block', 'Viralimalai Block', 'Kunnandarkoil Block', 'Gandarvakottai Block', 'Thiruvarankulam Block', 'Karambakudi Block', 'Arimalam Block', 'Thirumayam Block', 'Ponnamaravathi Block', 'Aranthangi Block', 'Avudaiyarkoil Block', 'Manamelkudi Block'],
      kilai: ['Keeranur', 'Annavasal', 'Kottaipattinam', 'Mimisal', 'Sithannavasal']
    },
    'Viruthunagar South/Sivakasi': {
      pagudhi: ['Sivakasi', 'Sattur', 'Rajapalayam', 'Srivilliputhur', 'Vembakottai', 'Watrap'],
      nagaram: ['Sivakasi Corporation', 'Rajapalayam', 'Srivilliputhur', 'Sattur', 'Thiruthangal', 'Watrap'],
      ondriyam: ['Sivakasi Block', 'Sattur Block', 'Vembakottai Block', 'Rajapalayam Block', 'Srivilliputhur Block', 'Watrap Block'],
      kilai: ['Thiruthangal', 'Krishnankoil', 'Seithur', 'Chatrapatti', 'Alangulam']
    },
    'Viruthunagar North': {
      pagudhi: ['Virudhunagar', 'Aruppukottai', 'Kariapatti', 'Tiruchuli'],
      nagaram: ['Virudhunagar', 'Aruppukottai', 'Kariapatti', 'Mallankinaru'],
      ondriyam: ['Virudhunagar Block', 'Aruppukottai Block', 'Kariapatti Block', 'Narikudi Block', 'Tiruchuli Block'],
      kilai: ['Pandalgudi', 'Narikudi', 'Aviyur', 'Kallupatti', 'M. Reddiapatti']
    },
    Sivagangai: {
      pagudhi: ['Sivagangai', 'Karaikudi', 'Devakottai', 'Manamadurai', 'Ilayangudi', 'Thirupuvanam', 'Tiruppattur', 'Singampunari'],
      nagaram: ['Karaikudi Corporation', 'Sivagangai', 'Devakottai', 'Manamadurai', 'Ilayangudi', 'Tiruppattur', 'Singampunari'],
      ondriyam: ['Sivagangai Block', 'Kalayarkoil Block', 'Manamadurai Block', 'Thirupuvanam Block', 'Ilayangudi Block', 'Devakottai Block', 'Kannangudi Block', 'Sakkottai Block', 'Kallal Block', 'Tiruppattur Block', 'Singampunari Block', 'S. Pudur Block'],
      kilai: ['Kallal', 'Pillaiyarpatti', 'Chettinad', 'Kottaiyur', 'Nattarasankottai']
    },
    Tirunelveli: {
      pagudhi: ['Tirunelveli', 'Palayamkottai', 'Ambasamudram', 'Cheranmahadevi', 'Nanguneri', 'Radhapuram', 'Tisayanvilai'],
      nagaram: ['Tirunelveli Corporation', 'Ambasamudram', 'Vikramasingapuram', 'Kalakkad', 'Nanguneri', 'Valliyur', 'Tisayanvilai'],
      ondriyam: ['Palayamkottai Block', 'Manur Block', 'Ambasamudram Block', 'Pappakudi Block', 'Cheranmahadevi Block', 'Kalakkad Block', 'Nanguneri Block', 'Valliyur Block', 'Radhapuram Block'],
      kilai: ['Kallidaikurichi', 'Pettai', 'Melapalayam', 'Mukkudal', 'Koodankulam']
    },
    Thoothukudi: {
      pagudhi: ['Thoothukudi', 'Kovilpatti', 'Tiruchendur', 'Srivaikuntam', 'Ettayapuram', 'Ottapidaram', 'Sathankulam', 'Vilathikulam'],
      nagaram: ['Thoothukudi Corporation', 'Kovilpatti', 'Kayalpattinam', 'Tiruchendur', 'Srivaikuntam', 'Ettayapuram', 'Sathankulam'],
      ondriyam: ['Thoothukudi Block', 'Karungulam Block', 'Srivaikuntam Block', 'Alwarthirunagari Block', 'Tiruchendur Block', 'Udangudi Block', 'Sathankulam Block', 'Kovilpatti Block', 'Kayathar Block', 'Ottapidaram Block', 'Vilathikulam Block', 'Pudur Block'],
      kilai: ['Udangudi', 'Kulasekarapattinam', 'Eral', 'Nazareth', 'Kalugumalai']
    },
    Ramanathapuram: {
      pagudhi: ['Ramanathapuram', 'Paramakudi', 'Rameswaram', 'Mudukulathur', 'Kadaladi', 'Kamuthi', 'Kilakarai', 'Tiruvadanai'],
      nagaram: ['Ramanathapuram', 'Paramakudi', 'Rameswaram', 'Kilakarai', 'Kamuthi', 'Mudukulathur', 'Thondi'],
      ondriyam: ['Ramanathapuram Block', 'Thiruppullani Block', 'Mandapam Block', 'R.S. Mangalam Block', 'Tiruvadanai Block', 'Paramakudi Block', 'Bogalur Block', 'Nainarkoil Block', 'Mudukulathur Block', 'Kamuthi Block', 'Kadaladi Block'],
      kilai: ['Mandapam', 'Thondi', 'Erwadi', 'Sayalkudi', 'Pamban']
    },
    Tiruppur: {
      pagudhi: ['Tiruppur North', 'Tiruppur South', 'Avinashi', 'Uthukuli', 'Palladam'],
      nagaram: ['Tiruppur Corporation', 'Avinashi', 'Palladam', 'Uthukuli', 'Mangalam'],
      ondriyam: ['Tiruppur Block', 'Avinashi Block', 'Uthukuli Block', 'Palladam Block', 'Pongalur Block'],
      kilai: ['Veerapandi', 'Perumanallur', 'Kunnathur', 'Mangalam', 'Cheyur']
    },
    'Thiruppur South': {
      pagudhi: ['Dharapuram', 'Kangeyam', 'Udumalaipettai', 'Madathukulam'],
      nagaram: ['Dharapuram', 'Udumalaipettai', 'Kangeyam', 'Vellakovil', 'Madathukulam'],
      ondriyam: ['Dharapuram Block', 'Kundadam Block', 'Mulanur Block', 'Kangeyam Block', 'Vellakovil Block', 'Udumalaipettai Block', 'Gudimangalam Block', 'Madathukulam Block'],
      kilai: ['Mulanur', 'Kundadam', 'Gudimangalam', 'Komaralingam', 'Amaravathi']
    },
    Tiruvannamalai: {
      pagudhi: ['Tiruvannamalai', 'Arni', 'Cheyyar', 'Polur', 'Vandavasi', 'Chengam', 'Kalasapakkam', 'Kilpennathur'],
      nagaram: ['Tiruvannamalai Corporation', 'Arni', 'Cheyyar', 'Polur', 'Vandavasi', 'Chengam'],
      ondriyam: ['Tiruvannamalai Block', 'Kilpennathur Block', 'Thurinjapuram Block', 'Polur Block', 'Chetpet Block', 'Kalasapakkam Block', 'Chengam Block', 'Pudupalayam Block', 'Thandrampattu Block', 'Jawadhu Hills Block', 'Arni Block', 'West Arni Block', 'Cheyyar Block', 'Anakkavoor Block', 'Vembakkam Block', 'Vandavasi Block', 'Thellar Block', 'Pernamallur Block'],
      kilai: ['Desur', 'Pernamallur', 'Kannamangalam', 'Sathanur', 'Jawadhu Hills']
    },
    Tiruvarur: {
      pagudhi: ['Tiruvarur', 'Mannargudi', 'Nannilam', 'Needamangalam', 'Thiruthuraipoondi', 'Kodavasal', 'Valangaiman', 'Koothanallur'],
      nagaram: ['Tiruvarur', 'Mannargudi', 'Koothanallur', 'Thiruthuraipoondi', 'Nannilam', 'Muthupet'],
      ondriyam: ['Tiruvarur Block', 'Nannilam Block', 'Kodavasal Block', 'Koradacheri Block', 'Valangaiman Block', 'Mannargudi Block', 'Needamangalam Block', 'Kottur Block', 'Thiruthuraipoondi Block', 'Muthupet Block'],
      kilai: ['Koradacheri', 'Kottur', 'Peralam', 'Alangudi', 'Edaiyur']
    },
    Kallakurichi: {
      pagudhi: ['Kallakurichi', 'Sankarapuram', 'Chinnasalem', 'Tirukkoyilur', 'Ulundurpet', 'Kalvarayan Hills'],
      nagaram: ['Kallakurichi', 'Tirukkoyilur', 'Ulundurpet', 'Sankarapuram', 'Chinnasalem'],
      ondriyam: ['Kallakurichi Block', 'Chinnasalem Block', 'Sankarapuram Block', 'Rishivandiyam Block', 'Kalvarayan Hills Block', 'Tirukkoyilur Block', 'Mugaiyur Block', 'Ulundurpet Block', 'Thirunavalur Block'],
      kilai: ['Rishivandiyam', 'Kachirayapalayam', 'Thiyagadurgam', 'Manalurpet', 'Thirunavalur']
    },
    Ariyalur: {
      pagudhi: ['Ariyalur', 'Udayarpalayam', 'Sendurai', 'Andimadam'],
      nagaram: ['Ariyalur', 'Jayankondam', 'Udayarpalayam', 'Varadarajanpettai'],
      ondriyam: ['Ariyalur Block', 'Thirumanur Block', 'Andimadam Block', 'Jayankondam Block', 'T. Palur Block', 'Sendurai Block'],
      kilai: ['Gangaikondacholapuram', 'Thirumanur', 'T. Palur', 'Meensurutti', 'Vikramangalam']
    }
  };

  const EXTRA_AREA_TA = {
    'North Chennai': 'வட சென்னை', 'Central Chennai': 'மத்திய சென்னை', 'South Chennai': 'தென் சென்னை',
    'Anna Nagar': 'அண்ணா நகர்', 'T. Nagar': 'தி. நகர்', Adyar: 'அடையாறு', Kodambakkam: 'கோடம்பாக்கம்',
    Royapuram: 'ராயபுரம்', 'Chennai Corporation': 'சென்னை மாநகராட்சி', 'Ambattur Zone': 'அம்பத்தூர்',
    'Madhavaram Zone': 'மாதவரம்', 'Tiruvottiyur Zone': 'திருவொற்றியூர்',
    'Sholinganallur Zone': 'சோழிங்கநல்லூர்', 'Alandur Zone': 'ஆலந்தூர்',
    'Valasaravakkam Zone': 'வளசரவாக்கம்', 'Manali Zone': 'மணலி',
    'RS Puram': 'ஆர்.எஸ். புரம்', Gandhipuram: 'காந்திபுரம்', Peelamedu: 'பீளமேடு',
    Singanallur: 'சிங்காநல்லூர்', 'Saibaba Colony': 'சாய்பாபா காலனி', Ukkadam: 'உக்கடம்',
    Kuniyamuthur: 'குனியமுத்தூர்', Thudiyalur: 'துடியலூர்', Saravanampatti: 'சரவணம்பட்டி',
    Kavundampalayam: 'கவுண்டம்பாளையம்', 'Coimbatore Corporation': 'கோயம்புத்தூர் மாநகராட்சி',
    Karamadai: 'காரமடை', 'KK Nagar': 'கே.கே. நகர்', Simmakkal: 'சிம்மக்கல்', Sellur: 'செல்லூர்',
    Thirunagar: 'திருநகர்', Arapalayam: 'ஆரப்பாளையம்', Goripalayam: 'கோரிப்பாளையம்',
    Tallakulam: 'தல்லாகுளம்', Palanganatham: 'பழங்காநத்தம்', Vilangudi: 'விளாங்குடி',
    'Madurai Corporation': 'மதுரை மாநகராட்சி', Sholavandan: 'சோழவந்தான்',
    'Thillai Nagar': 'தில்லை நகர்', Woraiyur: 'உறையூர்', 'K.K. Nagar': 'கே.கே. நகர்',
    Ariyamangalam: 'அரியமங்கலம்', 'Golden Rock': 'பொன்மலை', Cantonment: 'கன்டோன்மென்ட்',
    'Tiruchirappalli Corporation': 'திருச்சிராப்பள்ளி மாநகராட்சி', Thuvakudi: 'துவாக்குடி',
    Hasthampatti: 'அஸ்தம்பட்டி', Ammapet: 'அம்மாபேட்டை', Kondalampatti: 'கொண்டலாம்பட்டி',
    Suramangalam: 'சூரமங்கலம்', Fairlands: 'ஃபேர்லேண்ட்ஸ்', Alagapuram: 'அழகாபுரம்',
    Gugai: 'குகை', Shevapet: 'செவ்வாய்ப்பேட்டை', 'Salem Corporation': 'சேலம் மாநகராட்சி',
    Narasingapuram: 'நரசிங்கபுரம்', 'Tambaram Corporation': 'தாம்பரம் மாநகராட்சி',
    'Maraimalai Nagar': 'மறைமலை நகர்', Guduvanchery: 'கூடுவாஞ்சேரி', Mahabalipuram: 'மாமல்லபுரம்',
    'Avadi Corporation': 'ஆவடி மாநகராட்சி', Thiruverkadu: 'திருவேற்காடு',
    'Kancheepuram Corporation': 'காஞ்சிபுரம் மாநகராட்சி', 'Vellore Corporation': 'வேலூர் மாநகராட்சி',
    Pallikonda: 'பள்ளிகொண்டா', 'Erode Corporation': 'ஈரோடு மாநகராட்சி', Punjaipuliampatti: 'புஞ்சைபுளியம்பட்டி',
    'Tiruppur Corporation': 'திருப்பூர் மாநகராட்சி', Vellakovil: 'வெள்ளக்கோவில்',
    'Thanjavur Corporation': 'தஞ்சாவூர் மாநகராட்சி', 'Kumbakonam Corporation': 'கும்பகோணம் மாநகராட்சி',
    'Tirunelveli Corporation': 'திருநெல்வேலி மாநகராட்சி', Vikramasingapuram: 'விக்கிரமசிங்கபுரம்',
    Kalakkad: 'களக்காடு', Valliyur: 'வள்ளியூர்', 'Thoothukudi Corporation': 'தூத்துக்குடி மாநகராட்சி',
    Kayalpattinam: 'காயல்பட்டினம்', 'Dindigul Corporation': 'திண்டுக்கல் மாநகராட்சி',
    'Cuddalore Corporation': 'கடலூர் மாநகராட்சி', Nellikuppam: 'நெல்லிக்குப்பம்',
    'Hosur Corporation': 'ஓசூர் மாநகராட்சி', 'Nagercoil Corporation': 'நாகர்கோவில் மாநகராட்சி',
    Padmanabhapuram: 'பத்மநாபபுரம்', Kuzhithurai: 'குழித்துறை', Colachel: 'குளச்சல்',
    Marthandam: 'மார்த்தாண்டம்', Kanyakumari: 'கன்னியாகுமரி',
    Saidapet: 'சைதாப்பேட்டை', Thiruvanmiyur: 'திருவான்மியூர்', 'Besant Nagar': 'பெசன்ட் நகர்',
    Taramani: 'தரமணி', Pallikaranai: 'பள்ளிக்கரணை', Medavakkam: 'மேடவாக்கம்',
    Kotturpuram: 'கோட்டூர்புரம்', Nandanam: 'நந்தனம்', 'West Mambalam': 'மேற்கு மாம்பலம்',
    Triplicane: 'திருவல்லிக்கேணி', Chepauk: 'சேப்பாக்கம்', Royapettah: 'ராயப்பேட்டை',
    Alwarpet: 'ஆழ்வார்பேட்டை', Mandaveli: 'மந்தைவெளி', Santhome: 'சாந்தோம்',
    'R.A. Puram': 'ஆர்.ஏ. புரம்', Teynampet: 'தேனாம்பேட்டை', Marina: 'மெரினா',
    'Foreshore Estate': 'போர்ஷோர் எஸ்டேட்', Luz: 'லஸ்', Gopalapuram: 'கோபாலபுரம்',
    'Karpagam Avenue': 'கற்பகம் அவென்யூ', Kottivakkam: 'கொட்டிவாக்கம்', Neelankarai: 'நீலாங்கரை',
    Kilpauk: 'கீழ்ப்பாக்கம்', Nungambakkam: 'நுங்கம்பாக்கம்', Vadapalani: 'வடபழனி',
    'Shenoy Nagar': 'ஷெனாய் நகர்', Arumbakkam: 'அரும்பாக்கம்', Choolaimedu: 'சூளைமேடு',
    'Ashok Nagar': 'அசோக் நகர்', Virugambakkam: 'விருகம்பாக்கம்', Saligramam: 'சாலிகிராமம்',
    Vyasarpadi: 'வியாசர்பாடி', Washermanpet: 'வண்ணாரப்பேட்டை', 'R.K. Nagar': 'ஆர்.கே. நகர்',
    Manali: 'மணலி', Kasimedu: 'காசிமேடு', Ennore: 'எண்ணூர்',
    Korukkupet: 'கொருக்குப்பேட்டை', Moolakadai: 'மூலக்கடை', Ernavoor: 'எர்ணாவூர்',
    'Wimco Nagar': 'விம்கோ நகர்', Mint: 'தங்கசாலை', Kolathur: 'கொளத்தூர்',
    Villivakkam: 'வில்லிவாக்கம்', Puzhal: 'புழல்', 'Red Hills': 'செங்குன்றம்',
    Korattur: 'கொரட்டூர்', Mogappair: 'முகப்பேர்', Padi: 'பாடி',
    Retteri: 'ரெட்டேரி', 'Periyar Nagar': 'பெரியார் நகர்', 'MKB Nagar': 'எம்.கே.பி. நகர்',
    Surapet: 'சூரப்பட்டு', Thirumazhisai: 'திருமழிசை', Kadambathur: 'கடம்பத்தூர்',
    Kattupakkam: 'காட்டுப்பாக்கம்', Iyyappanthangal: 'அய்யப்பன்தாங்கல்', Kumananchavadi: 'குமணன்சாவடி',
    Nazarathpet: 'நசரத்பேட்டை', Pattabiram: 'பட்டாபிராம்', Poondi: 'பூண்டி',
    Ellapuram: 'எல்லாபுரம்', Minjur: 'மீஞ்சூர்', Kakkalur: 'காக்களூர்',
    Manavalanagar: 'மணவாளநகர்', Periyapalayam: 'பெரியபாளையம்', Arani: 'ஆரணி',
    Sholavaram: 'சோழவரம்', Pazhaverkadu: 'பழவேற்காடு', Acharapakkam: 'அச்சரப்பாக்கம்',
    Kattankulathur: 'காட்டாங்கொளத்தூர்', Chithamur: 'சித்தாமூர்', Lathur: 'லத்தூர்',
    'Singaperumal Koil': 'சிங்கபெருமாள் கோவில்', Kelambakkam: 'கேளம்பாக்கம்', Kovalam: 'கோவளம்',
    Padalam: 'படாளம்', Karunguzhi: 'கருங்குழி', Melmaruvathur: 'மேல்மருவத்தூர்',
    Chromepet: 'குரோம்பேட்டை', Porur: 'போரூர்', Pammal: 'பம்மல்',
    Anakaputhur: 'அனகாபுத்தூர்', 'Nandivaram-Guduvancheri': 'நந்திவரம்-கூடுவாஞ்சேரி', 'St. Thomas Mount': 'பரங்கிமலை',
    Selaiyur: 'சேலையூர்', Chitlapakkam: 'சிட்லபாக்கம்', Sembakkam: 'செம்பாக்கம்',
    Perungalathur: 'பெருங்களத்தூர்', Urapakkam: 'ஊரப்பாக்கம்', Madambakkam: 'மாடம்பாக்கம்',
    Mangadu: 'மாங்காடு', Enathur: 'ஏனாத்தூர்', Orikkai: 'ஓரிக்கை',
    Sunguvarchatram: 'சுங்குவார்சத்திரம்', Oragadam: 'ஒரகடம்', Salavakkam: 'சாலவாக்கம்',
    Neyveli: 'நெய்வேலி', Annagramam: 'அண்ணாகிராமம்', Parangipettai: 'பரங்கிப்பேட்டை',
    Keerapalayam: 'கீரப்பாளையம்', Melbhuvanagiri: 'மேல்புவனகிரி', Kammapuram: 'கம்மாபுரம்',
    Mangalur: 'மங்களூர்', Nallur: 'நல்லூர்', Kumaratchi: 'குமராட்சி',
    'Neyveli Township': 'நெய்வேலி நகரியம்', Vadalur: 'வடலூர்', 'Annamalai Nagar': 'அண்ணாமலை நகர்',
    Pennadam: 'பெண்ணாடம்', Sethiyathope: 'சேத்தியாத்தோப்பு', Periyanaickenpalayam: 'பெரியநாயக்கன்பாளையம்',
    Sarcarsamakulam: 'சர்க்கார்சாமக்குளம்', Vadavalli: 'வடவள்ளி', Kalapatti: 'காளப்பட்டி',
    Kovilpalayam: 'கோவில்பாளையம்', Sirumugai: 'சிறுமுகை', 'Pollachi North': 'பொள்ளாச்சி வடக்கு',
    'Pollachi South': 'பொள்ளாச்சி தெற்கு', Sultanpet: 'சுல்தான்பேட்டை', Thondamuthur: 'தொண்டாமுத்தூர்',
    Sundarapuram: 'சுந்தராபுரம்', Podanur: 'போத்தனூர்', Ondipudur: 'ஒண்டிப்புதூர்',
    Irugur: 'இருகூர்', Negamam: 'நெகமம்', Vettaikaranpudur: 'வேட்டைக்காரன்புதூர்',
    Odugathur: 'ஒடுகத்தூர்', Kaniyambadi: 'கணியம்பாடி', Sathuvachari: 'சத்துவாச்சாரி',
    Bagayam: 'பாகாயம்', Thorapadi: 'தோரப்பாடி', Virinchipuram: 'விரிஞ்சிபுரம்',
    Latheri: 'லத்தேரி', Jolarpet: 'ஜோலார்பேட்டை', Kandili: 'கந்திலி',
    Alangayam: 'ஆலங்காயம்', Madhanur: 'மாதனூர்', 'Yelagiri Hills': 'ஏலகிரி மலை',
    Pachur: 'பச்சூர்', Udayendiram: 'உதயேந்திரம்', Walajapet: 'வாலாஜாபேட்டை',
    Melvisharam: 'மேல்விஷாரம்', Kaveripakkam: 'காவேரிப்பாக்கம்', Timiri: 'திமிரி',
    'SIPCOT Ranipet': 'சிப்காட் ராணிப்பேட்டை', Kalavai: 'கலவை', Banavaram: 'பணவரம்',
    'Theni-Allinagaram': 'தேனி-அல்லிநகரம்', Cumbum: 'கம்பம்', Chinnamanur: 'சின்னமனூர்',
    'K. Myladumparai': 'க. மயிலாடும்பாறை', Veerapandi: 'வீரபாண்டி', Devadanapatti: 'தேவதானப்பட்டி',
    Kombai: 'கோம்பை', Thevaram: 'தேவாரம்', Bodi: 'போடி',
    Mayiladumparai: 'மயிலாடும்பாறை', Valavanur: 'வளவனூர்', Ananthapuram: 'அனந்தபுரம்',
    Koliyanur: 'கோலியனூர்', Kanai: 'காணை', Olakkur: 'ஒலக்கூர்',
    Mailam: 'மயிலம்', Vallam: 'வல்லம்', Mugaiyur: 'முகையூர்',
    Kandamangalam: 'கண்டமங்கலம்', Auroville: 'ஆரோவில்', Mundiyampakkam: 'முண்டியம்பாக்கம்',
    Kottakuppam: 'கோட்டக்குப்பம்', Puducherry: 'புதுச்சேரி', Oulgaret: 'உழவர்கரை',
    Villianur: 'வில்லியனூர்', Bahour: 'பாகூர்', Ariyankuppam: 'அரியாங்குப்பம்',
    Karaikal: 'காரைக்கால்', Mahe: 'மாஹே', Yanam: 'ஏனாம்',
    Mannadipet: 'மண்ணாடிப்பட்டு', Nettapakkam: 'நெட்டப்பாக்கம்', Lawspet: 'லாஸ்பேட்டை',
    Muthialpet: 'முத்தியால்பேட்டை', Mudaliarpet: 'முதலியார்பேட்டை', Reddiarpalayam: 'ரெட்டியார்பாளையம்',
    Kalapet: 'காலாப்பட்டு', Kirumampakkam: 'கிருமாம்பாக்கம்', Arumbavur: 'அரும்பாவூர்',
    Kurumbalur: 'குரும்பலூர்', Labbaikudikadu: 'லப்பைக்குடிகாடு', Poolambadi: 'பூலாம்பாடி',
    Siruvachur: 'சிறுவாச்சூர்', Esanai: 'எசனை', Chettikulam: 'செட்டிகுளம்',
    Padalur: 'பாடலூர்', Kaikalathur: 'கைகளத்தூர்', Andhanallur: 'அந்தநல்லூர்',
    Manikandam: 'மணிகண்டம்', Pullambadi: 'புள்ளம்பாடி', Uppiliyapuram: 'உப்பிலியபுரம்',
    Vaiyampatti: 'வையம்பட்டி', Tathaiyangarpet: 'தாத்தையங்கார்பேட்டை', Samayapuram: 'சமயபுரம்',
    Kallikudi: 'கள்ளிக்குடி', Adirampattinam: 'அதிராம்பட்டினம்', Thiruvonam: 'திருவோணம்',
    Ammapettai: 'அம்மாபேட்டை', Thiruppanandal: 'திருப்பனந்தாள்', Madukkur: 'மதுக்கூர்',
    Sethubavachatram: 'சேதுபாவாசத்திரம்', Swamimalai: 'சுவாமிமலை', Darasuram: 'தாராசுரம்',
    Ayyampettai: 'அய்யம்பேட்டை', Pallapatti: 'பள்ளபட்டி', Thanthoni: 'தாந்தோணி',
    'K. Paramathi': 'க. பரமத்தி', Thogamalai: 'தோகைமலை', Vengamedu: 'வெங்கமேடு',
    Pasupathipalayam: 'பசுபதிபாளையம்', 'Inam Karur': 'இனாம் கரூர்', Velayuthampalayam: 'வேலாயுதம்பாளையம்',
    Namagiripettai: 'நாமகிரிப்பேட்டை', Erumapatti: 'எருமப்பட்டி', Puduchatram: 'புதுச்சத்திரம்',
    Vennandur: 'வெண்ணந்தூர்', Belukurichi: 'பேளுக்குறிச்சி', Semmedu: 'செம்மேடு',
    Pallipalayam: 'பள்ளிபாளையம்', Elachipalayam: 'எலச்சிபாளையம்', Mallasamudram: 'மல்லசமுத்திரம்',
    Paramathi: 'பரமத்தி', Kabilarmalai: 'கபிலர்மலை', Jedarpalayam: 'ஜேடர்பாளையம்',
    'Sankari Road': 'சங்ககிரி சாலை', Eriyur: 'ஏரியூர்', Morappur: 'மொரப்பூர்',
    Kadathur: 'கடத்தூர்', Hogenakkal: 'ஒகேனக்கல்', Kambainallur: 'கம்பைநல்லூர்',
    Marandahalli: 'மாரண்டஹள்ளி', Kaveripattinam: 'காவேரிப்பட்டினம்', Mathur: 'மாத்தூர்',
    Rayakottai: 'ராயக்கோட்டை', Singarapettai: 'சிங்காரப்பேட்டை', Samalpatti: 'சாமல்பட்டி',
    Paiyur: 'பையூர்', Kelamangalam: 'கெலமங்கலம்', Thally: 'தளி',
    Bagalur: 'பாகலூர்', Mathigiri: 'மத்திகிரி', Zuzuvadi: 'ஜூஜூவாடி',
    Berigai: 'பேரிகை', Thammampatti: 'தம்மம்பட்டி', Ayothiapattinam: 'அயோத்தியாபட்டினம்',
    Karumandurai: 'கருமந்துறை', Veeraganur: 'வீரகனூர்', Jalakandapuram: 'ஜலகண்டாபுரம்',
    Panamarathupatti: 'பனமரத்துப்பட்டி', Tharamangalam: 'தாரமங்கலம்', Mecheri: 'மேச்சேரி',
    Nangavalli: 'நங்கவள்ளி', 'MacDonald Choultry': 'மகுடஞ்சாவடி', Konganapuram: 'கொங்கணாபுரம்',
    Chennimalai: 'சென்னிமலை', 'T.N. Palayam': 'டி.என். பாளையம்', Bhavanisagar: 'பவானிசாகர்',
    Chithode: 'சித்தோடு', Kanjikoil: 'காஞ்சிக்கோவில்', Kavindapadi: 'கவுந்தப்பாடி',
    Batlagundu: 'பட்டிவீரன்பட்டி', Dindigul: 'திண்டுக்கல்', Reddiarchatram: 'ரெட்டியார்சத்திரம்',
    Sanarpatti: 'சாணார்பட்டி', Thoppampatti: 'தொப்பம்பட்டி', Vadamadurai: 'வடமதுரை',
    Guziliamparai: 'குஜிலியம்பாறை', Chinnalapatti: 'சின்னாளபட்டி', Ayakudi: 'ஆயக்குடி',
    Sempatti: 'செம்பட்டி', Kottampatti: 'கொட்டாம்பட்டி', Alanganallur: 'அலங்காநல்லூர்',
    Chellampatti: 'செல்லம்பட்டி', Sedapatti: 'சேடப்பட்டி', 'T. Kallupatti': 'டி. கல்லுப்பட்டி',
    Nagercoil: 'நாகர்கோவில்', Rajakkamangalam: 'ராஜாக்கமங்கலம்', Kurunthencode: 'குருந்தன்கோடு',
    Thuckalay: 'தக்கலை', Melpuram: 'மேல்புரம்', Munchirai: 'முஞ்சிறை',
    Suchindram: 'சுசீந்திரம்', Boothapandi: 'பூதப்பாண்டி', Karungal: 'கருங்கல்',
    Arumanai: 'அருமனை', Velankanni: 'வேளாங்கண்ணி', Thittacheri: 'திட்டச்சேரி',
    Thirumarugal: 'திருமருகல்', Keelaiyur: 'கீழையூர்', Thalainayar: 'தலைஞாயிறு',
    Nagore: 'நாகூர்', Kodiakkarai: 'கோடியக்கரை', Vaitheeswarankoil: 'வைத்தீஸ்வரன்கோவில்',
    Sembanarkoil: 'செம்பனார்கோவில்', Kollidam: 'கொள்ளிடம்', Poompuhar: 'பூம்புகார்',
    Porayar: 'பொறையார்', Keeranur: 'கீரனூர்', Thiruvappur: 'திருவப்பூர்',
    Annavasal: 'அன்னவாசல்', Kunnandarkoil: 'குன்னாண்டார்கோவில்', Thiruvarankulam: 'திருவரங்குளம்',
    Arimalam: 'அரிமளம்', Kottaipattinam: 'கோட்டைப்பட்டினம்', Mimisal: 'மீமிசல்',
    Sithannavasal: 'சித்தன்னவாசல்', Thiruthangal: 'திருத்தங்கல்', Krishnankoil: 'கிருஷ்ணன்கோவில்',
    Seithur: 'சேத்தூர்', Chatrapatti: 'சத்திரப்பட்டி', Mallankinaru: 'மல்லாங்கிணறு',
    Narikudi: 'நரிக்குடி', Pandalgudi: 'பந்தல்குடி', Aviyur: 'ஆவியூர்',
    Kallupatti: 'கல்லுப்பட்டி', 'M. Reddiapatti': 'எம். ரெட்டியபட்டி', Kannangudi: 'கண்ணங்குடி',
    Sakkottai: 'சாக்கோட்டை', Kallal: 'கல்லல்', 'S. Pudur': 'எஸ். புதூர்',
    Pillaiyarpatti: 'பிள்ளையார்பட்டி', Chettinad: 'செட்டிநாடு', Kottaiyur: 'கோட்டையூர்',
    Nattarasankottai: 'நாட்டரசன்கோட்டை', Pappakudi: 'பாப்பாக்குடி', Kallidaikurichi: 'கல்லிடைக்குறிச்சி',
    Pettai: 'பேட்டை', Melapalayam: 'மேலப்பாளையம்', Mukkudal: 'முக்கூடல்',
    Koodankulam: 'கூடங்குளம்', Karungulam: 'கருங்குளம்', Alwarthirunagari: 'ஆழ்வார்திருநகரி',
    Udangudi: 'உடன்குடி', Pudur: 'புதூர்', Kulasekarapattinam: 'குலசேகரப்பட்டினம்',
    Nazareth: 'நாசரேத்', Kalugumalai: 'கழுகுமலை', Thondi: 'தொண்டி',
    Thiruppullani: 'திருப்புல்லாணி', Mandapam: 'மண்டபம்', 'R.S. Mangalam': 'ஆர்.எஸ். மங்கலம்',
    Bogalur: 'போகலூர்', Nainarkoil: 'நயினார்கோவில்', Erwadi: 'ஏர்வாடி',
    Sayalkudi: 'சாயல்குடி', Pamban: 'பாம்பன்', Mangalam: 'மங்கலம்',
    Tiruppur: 'திருப்பூர்', Pongalur: 'பொங்கலூர்', Perumanallur: 'பெருமாநல்லூர்',
    Kunnathur: 'குன்னத்தூர்', Cheyur: 'செய்யூர்', Kundadam: 'குண்டடம்',
    Mulanur: 'மூலனூர்', Gudimangalam: 'குடிமங்கலம்', Komaralingam: 'கொமரலிங்கம்',
    Amaravathi: 'அமராவதி', Thurinjapuram: 'துரிஞ்சாபுரம்', Pudupalayam: 'புதுப்பாளையம்',
    'Jawadhu Hills': 'ஜவ்வாது மலை', 'West Arni': 'மேற்கு ஆரணி', Anakkavoor: 'அனக்காவூர்',
    Thellar: 'தெல்லார்', Pernamallur: 'பெரணமல்லூர்', Desur: 'தேசுர்',
    Kannamangalam: 'கண்ணமங்கலம்', Sathanur: 'சாத்தனூர்', Koradacheri: 'கொரடாச்சேரி',
    Kottur: 'கோட்டூர்', Peralam: 'பேரளம்', Edaiyur: 'எடையூர்',
    Rishivandiyam: 'ரிஷிவந்தியம்', Thirunavalur: 'திருநாவலூர்', Kachirayapalayam: 'கச்சிராயப்பாளையம்',
    Thiyagadurgam: 'தியாகதுருகம்', Manalurpet: 'மணலூர்பேட்டை', Jayankondam: 'ஜெயங்கொண்டம்',
    Varadarajanpettai: 'வரதராஜன்பேட்டை', Thirumanur: 'திருமானூர்', 'T. Palur': 'டி. பாளூர்',
    Gangaikondacholapuram: 'கங்கைகொண்ட சோழபுரம்', Meensurutti: 'மீன்சுருட்டி', Vikramangalam: 'விக்ரமங்கலம்'
  };

  function getAreaLabel(enName, lang = 'en') {
    if (lang !== 'ta') return enName;

    if (EXTRA_AREA_TA[enName]) return EXTRA_AREA_TA[enName];
    if (TALUK_TA[enName]) return TALUK_TA[enName];

    const distMatch = TAMIL_NADU_DISTRICTS.find((d) => d.name === enName);
    if (distMatch) return distMatch.taName;

    const suffixes = [
      [' Block', ' ஒன்றியம்'],
      [' Zone', ''],
      [' Municipality', ' நகராட்சி'],
      [' Corporation', ' மாநகராட்சி'],
      [' Union', ' ஒன்றியம்']
    ];
    for (const [enSuf, taSuf] of suffixes) {
      if (enName.endsWith(enSuf)) {
        const base = enName.slice(0, -enSuf.length);
        const baseTa = EXTRA_AREA_TA[base] || TALUK_TA[base] || base;
        return `${baseTa}${taSuf}`;
      }
    }
    return enName;
  }

  const DISTRICT_BASE_KEY = {
    'South Chennai': 'Chennai',
    'South Chennai East': 'Chennai',
    'Central Chennai': 'Chennai',
    Vadachennai: 'Chennai',
    'Vadachennai west': 'Chennai',
    'Chennai Puranagar': 'Chengalpattu',
    'Thiruvallur South': 'Tiruvallur',
    'Thiruvallur West': 'Tiruvallur',
    Chengalpat: 'Chengalpattu',
    Kanjipuram: 'Kancheepuram',
    'Coimbatore South': 'Coimbatore',
    Tirupaththur: 'Tirupathur',
    Ranipettai: 'Ranipet',
    Pudhucherry: 'Pudhucherry',
    Trichy: 'Tiruchirappalli',
    'Namakkal east': 'Namakkal',
    'Namakkal west/kumarapalayam': 'Namakkal',
    Hosur: 'Krishnagiri',
    'Salem East': 'Salem',
    'Salem West': 'Salem',
    'Kanyakumari/Nagarkovil': 'Kanniyakumari',
    Nagapatinam: 'Nagapattinam',
    Mayiladudurai: 'Mayiladuthurai',
    Pudhukottai: 'Pudukkottai',
    'Viruthunagar South/Sivakasi': 'Virudhunagar',
    'Viruthunagar North': 'Virudhunagar',
    'Sivagangai/Karaikudi': 'Sivagangai',
    Thirunalveli: 'Tirunelveli',
    Ramanadhapuram: 'Ramanathapuram',
    Thiruppur: 'Tiruppur',
    'Thiruppur South': 'Tiruppur',
    Thiruvannamalai: 'Tiruvannamalai',
    Thiruvarur: 'Tiruvarur',
    'Madurai West': 'Madurai'
  };

  function getPadhaviAreaOptions(districtName, padhavi) {
    if (!districtName) return [];
    const lookupKey = DISTRICT_BASE_KEY[districtName] || districtName;
    const base =
      lookupKey === 'Pudhucherry'
        ? ['Puducherry', 'Oulgaret', 'Villianur', 'Bahour', 'Ariyankuppam', 'Karaikal', 'Mahe', 'Yanam']
        : (DISTRICT_TALUKS[lookupKey] || []);
    const spec = DISTRICT_SPECIFIC_AREAS[districtName] || DISTRICT_SPECIFIC_AREAS[lookupKey] || {};

    let rawList = base;
    if (padhavi === 'நகர நிர்வாகி' && spec.nagaram) {
      rawList = spec.nagaram;
    } else if (padhavi === 'பகுதி நிர்வாகி' && spec.pagudhi) {
      rawList = spec.pagudhi;
    } else if (padhavi === 'ஒன்றிய நிர்வாகி' && spec.ondriyam) {
      rawList = spec.ondriyam;
    } else if (padhavi === 'கிளை நிர்வாகி' && spec.kilai) {
      rawList = spec.kilai;
    } else if (padhavi === 'தொகுதி நிர்வாகி') {
      rawList = spec.pagudhi || base;
    } else if (padhavi === 'மாவட்ட நிர்வாகி') {
      rawList = TAMIL_NADU_DISTRICTS.map((d) => d.name);
    }

    return Array.from(new Set(rawList));
  }

  function getCurrentPortalState() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('admin-mumbai') || path.includes('mumbai.html')) return 'mumbai';
    if (path.includes('admin-kerala') || path.includes('kerala.html')) return 'kerala';
    if (path.includes('admin-andhra') || path.includes('andhra.html')) return 'andhra';
    return 'tamilnadu';
  }

  const STORAGE_KEY = 'dni_urupinar_members_v1';

  function getStateStorageKey() {
    const st = getCurrentPortalState();
    return st === 'tamilnadu' ? STORAGE_KEY : `${STORAGE_KEY}_${st}`;
  }

  function getMembers() {
    try {
      const raw = localStorage.getItem(getStateStorageKey());
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveMembers(members) {
    localStorage.setItem(getStateStorageKey(), JSON.stringify(members));
  }

  const isNativeApp = Boolean(
    (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) ||
    window.location.protocol === 'capacitor:'
  );
  const API_BASE = isNativeApp
    ? 'https://dni-membership-portal-sj5t.vercel.app'
    : window.location.port === '8080'
    ? ''
    : (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:8080'
    : '';

  async function fetchMembers() {
    try {
      const st = getCurrentPortalState();
      const token = sessionStorage.getItem('dni_admin_api_token') || '';
      const res = await fetch(`${API_BASE}/api/members?state=${encodeURIComponent(st)}`, {
        headers: token ? { 'X-Admin-Token': token } : {}
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) return data;
      }
    } catch {
      // Fallback to localStorage if server.py is not running
    }
    return getMembers();
  }

  async function fetchMemberById(id) {
    try {
      const st = getCurrentPortalState();
      const token = sessionStorage.getItem('dni_admin_api_token') || '';
      const res = await fetch(`${API_BASE}/api/members/${encodeURIComponent(id)}?state=${encodeURIComponent(st)}`, {
        headers: token ? { 'X-Admin-Token': token } : {}
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.id) return data;
      }
    } catch {
      // Fallback to localStorage if server is unreachable
    }
    return getMembers().find((m) => m.id === id) || null;
  }

  async function createMember(member) {
    const st = getCurrentPortalState();
    let res;
    try {
      res = await fetch(`${API_BASE}/api/members?state=${encodeURIComponent(st)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(member)
      });
    } catch {
      // Fallback to localStorage only when running locally without a backend server
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        const members = getMembers();
        members.unshift(member);
        try {
          saveMembers(members);
        } catch {
          member.photo = '';
          saveMembers(members);
        }
        return member;
      }
      throw new Error('Network error: Could not reach the server to save your form. Please check your internet and try again.');
    }

    const data = await res.json().catch(() => ({}));
    if (res.ok && data && data.member) {
      return data.member;
    }
    throw new Error(data.error || `Failed to save record to database (HTTP ${res.status}).`);
  }

  async function updateMember(id, updates) {
    const st = getCurrentPortalState();
    const token = sessionStorage.getItem('dni_admin_api_token') || '';
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['X-Admin-Token'] = token;

    try {
      const res = await fetch(`${API_BASE}/api/members/${encodeURIComponent(id)}?state=${encodeURIComponent(st)}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updates)
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data && data.member) {
        return { ok: true, member: data.member };
      }
      return { ok: false, error: data.error || `Update failed (HTTP ${res.status})` };
    } catch {
      // Fallback to localStorage only when server is unreachable
      const members = getMembers();
      const idx = members.findIndex((m) => m.id === id);
      if (idx !== -1) {
        members[idx] = { ...members[idx], ...updates };
        saveMembers(members);
        return { ok: true, member: members[idx], offline: true };
      }
      return { ok: false, error: 'Cannot reach server to save changes.' };
    }
  }

  async function deleteMember(id) {
    try {
      const st = getCurrentPortalState();
      const token = sessionStorage.getItem('dni_admin_api_token') || '';
      const res = await fetch(`${API_BASE}/api/members/${encodeURIComponent(id)}?state=${encodeURIComponent(st)}`, {
        method: 'DELETE',
        headers: token ? { 'X-Admin-Token': token } : {}
      });
      if (res.ok) return true;
    } catch {
      // Fallback to localStorage
    }
    const current = getMembers();
    const target = current.find((m) => m.id === id);
    const updated = current.filter((m) => m.id !== id);
    if (target) {
      const code = (target.districtCode || getDistrictCode(target.district) || 'XXX').toUpperCase();
      const sameDist = updated
        .filter((m) => (m.districtCode || getDistrictCode(m.district) || 'XXX').toUpperCase() === code)
        .sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')) || String(a.id).localeCompare(String(b.id)));
      sameDist.forEach((m, idx) => {
        m.id = `DNI-${code}-2026-${String(idx + 1).padStart(4, '0')}`;
      });
    }
    saveMembers(updated);
    return true;
  }

  function getDistrictCode(districtName) {
    const st = getCurrentPortalState();
    if (st === 'mumbai') return 'MH';
    if (st === 'kerala') return 'KER';
    if (st === 'andhra') return 'AP';
    const match = TAMIL_NADU_DISTRICTS.find(
      (d) => d.name === districtName || d.taName === districtName
    );
    return match ? match.code : 'XXX';
  }

  function populateDistrictSelect(selectEl, includeIndex = true, lang = 'en') {
    if (!selectEl) return;
    const currentVal = selectEl.value;
    const firstOpt = selectEl.querySelector('option[value=""]');
    selectEl.innerHTML = '';
    if (firstOpt) selectEl.appendChild(firstOpt);

    TAMIL_NADU_DISTRICTS.forEach((dist, idx) => {
      const opt = document.createElement('option');
      opt.value = dist.name;
      opt.dataset.code = dist.code;
      const displayName = lang === 'ta' ? dist.taName : dist.name;
      opt.textContent = includeIndex ? `${idx + 1}. ${displayName}` : displayName;
      selectEl.appendChild(opt);
    });

    if (currentVal) selectEl.value = currentVal;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  return {
    TAMIL_NADU_DISTRICTS,
    DISTRICT_TALUKS,
    getTalukLabel,
    getAreaLabel,
    getPadhaviAreaOptions,
    STORAGE_KEY,
    getMembers,
    saveMembers,
    fetchMembers,
    fetchMemberById,
    createMember,
    updateMember,
    deleteMember,
    getDistrictCode,
    populateDistrictSelect,
    escapeHtml
  };
})();
