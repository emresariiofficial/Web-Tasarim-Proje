const secimKutusu= document.getElementById("Secim");
const kadinButonu= document.getElementById("Kadin_Butonu");
const erkekButonu=document.getElementById("Erkek_Butonu");
const kayitliSecim= sessionStorage.getItem("koleksiyonSecimi");
if (kayitliSecim){
    secimKutusu.style.display="none";
}
kadinButonu.addEventListener("click",function(){
    sessionStorage.setItem("koleksiyonSecimi","kadin");
    secimKutusu.style.display="none";
})
erkekButonu.addEventListener("click",function(){
    sessionStorage.setItem("koleksiyonSecimi","erkek");
    secimKutusu.style.display="none";
})
