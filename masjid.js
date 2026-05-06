// JAM
function updateClock(){
const now = new Date()
document.getElementById("clock").innerHTML =
now.toLocaleTimeString("id-ID")
}
setInterval(updateClock,1000)


// HIJRIYAH
function hijriDate(){
const today = new Date()

const hijri = new Intl.DateTimeFormat(
'id-TN-u-ca-islamic',
{day:'numeric',month:'long',year:'numeric'}
).format(today)

document.getElementById("hijri-date").innerHTML =
"Tanggal Hijriyah : " + hijri
}
hijriDate()


// JADWAL JUMAT MEI
const khotib = [
"Ustadz Humam",
"Ustadz Syifa",
"Ustadz Arya",
"Ustadz Humam",
"Ustadz Arya"
];

const muajin = [
"Adit",
"Martin",
"Raihan",
"Asep",
"Sarwani"
];

function generateJumatMei(){

const tbody = document.getElementById("jadwalJumat")
tbody.innerHTML = ""

const tahun = 2026
const bulan = 4

let tanggal = new Date(tahun, bulan, 1)
let index = 0

while(tanggal.getMonth() === bulan){

if(tanggal.getDay() === 5){

const row = `
<tr>
<td>${tanggal.toLocaleDateString("id-ID",{
weekday:"long",
day:"numeric",
month:"long",
year:"numeric"
})}</td>
<td>${khotib[index] || "-"}</td>
<td>${muajin[index] || "-"}</td>
</tr>
`

tbody.innerHTML += row
index++
}

tanggal.setDate(tanggal.getDate()+1)
}

}

generateJumatMei()


// ADZAN
const adzan = document.getElementById("adzanAudio")

function cekAdzan(){

const now = new Date()
const jam = now.getHours()
const menit = now.getMinutes()
const detik = now.getSeconds()

const jadwal = [
{jam:4, menit:45 , nama:"Subuh"},
{jam:12, menit:4, nama:"Dzuhur"},
{jam:15, menit:7, nama:"Ashar"},
{jam:18, menit:10, nama:"Maghrib"},
{jam:19, menit:20, nama:"Isya"}
]

jadwal.forEach(waktu=>{

if(jam===waktu.jam && menit===waktu.menit && detik===0){

adzan.play().catch(()=>{})
alert("Waktu Adzan " + waktu.nama)

}

})

}

setInterval(cekAdzan,1000)