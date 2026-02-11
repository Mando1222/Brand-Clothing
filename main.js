document.addEventListener("DOMContentLoaded", function () {

/* ===== السلايدر ===== */
const slides = document.getElementById("slides");
const products = document.querySelectorAll(".product");
const leftArrow = document.querySelector(".left");
const rightArrow = document.querySelector(".right");

let index = 0;
let autoSlide;

function getVisibleCount() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
}

function moveSlide() {
    const visible = getVisibleCount();
    const slideWidth = 100 / visible;
    slides.style.transform = `translateX(-${index * slideWidth}%)`;
}

rightArrow.onclick = () => {
    if (index < products.length - getVisibleCount()) {
        index++;
    } else {
        index = 0;
    }
    moveSlide();
};

leftArrow.onclick = () => {
    if (index > 0) {
        index--;
    } else {
        index = products.length - getVisibleCount();
    }
    moveSlide();
};

/* أوتو سلايدر */
function startAuto() {
    autoSlide = setInterval(() => rightArrow.click(), 4000);
}
function stopAuto() { clearInterval(autoSlide); }

startAuto();
document.querySelector(".slider-section").addEventListener("mouseenter", stopAuto);
document.querySelector(".slider-section").addEventListener("mouseleave", startAuto);
window.addEventListener("resize", moveSlide);

/* ===== السلة ===== */
let cart = [];

const cartIcon = document.getElementById("cart-icon");
const cartBox = document.getElementById("cart-box");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

const showCheckout = document.getElementById("show-checkout");
const checkoutForm = document.getElementById("checkout-form");
const confirmOrder = document.getElementById("confirm-order");
const popup = document.getElementById("popup");

/* فتح السلة */
if (cartIcon) {
    cartIcon.onclick = () => {
        cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
    };
}

/* عرض الفورم عند "اطلب الآن" */
if (showCheckout) {
    showCheckout.onclick = () => {
        if (cart.length === 0) {
            showPopup("السلة فارغة");
            return;
        }
        checkoutForm.style.display = "block";
    };
}
const shareBtn = document.getElementById("share-btn");

const addLocationBtn = document.getElementById("add-location-btn");

if (addLocationBtn) {
    addLocationBtn.onclick = () => {
        if (!navigator.geolocation) {
            showPopup("المتصفح لا يدعم الحصول على الموقع 📍");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                // إنشاء رابط Google Maps بالإحداثيات
                const mapsLink = `https://www.google.com/maps?q=${lat},${lng}`;

                // إضافة الرابط إلى حقل العنوان
                const addressInput = document.getElementById("cust-address");
                addressInput.value = mapsLink;

                showPopup("تم إضافة موقعك الحالي إلى العنوان ✅");
            },
            (error) => {
                showPopup("تعذر الحصول على الموقع 📍، تأكد من السماح بالوصول");
                console.error(error);
            }
        );
    };
}

/* تأكيد الطلب */
if (confirmOrder) {
    confirmOrder.onclick = () => {
        const name = document.getElementById("cust-name").value;
        const phone = document.getElementById("cust-phone").value;
        const address = document.getElementById("cust-address").value;
        


        if (!name || !phone || !address) {
            showPopup("من فضلك املأ كل البيانات");
            return;
        }

        let message = `طلب جديد:\n\nالاسم: ${name}\nالهاتف: ${phone}\nالعنوان: ${address}\n\n`;
        let total = 0;

        cart.forEach(item => {
            message += `${item.name} - ${item.price} جنيه\n`;
            total += item.price;
        });

        message += `\nالإجمالي: ${total} جنيه`;

        window.open(`https://wa.me/201004561691?text=${encodeURIComponent(message)}`, "_blank");

        cart = [];
        checkoutForm.style.display = "none";
        renderCart();
        showPopup("تم إرسال الطلب بنجاح ✅");
    };
}

/* ===== إضافة منتجات إلى السلة ===== */
const addBtns = document.querySelectorAll(".add-btn");

addBtns.forEach((btn, index) => {
    btn.onclick = () => {
        const product = products[index];
        const name = product.querySelector("h3").innerText;
        const price = parseFloat(product.dataset.price);

        cart.push({ name, price });

        renderCart();

        showPopup(`${name} تم إضافته إلى السلة ✅`);

        // أنيميشن السلة
        cartIcon.classList.add("cart-animate");
        setTimeout(() => cartIcon.classList.remove("cart-animate"), 400);
    };
});

/* ===== تحديث السلة ===== */
function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, i) => {
        total += item.price;
        cartItems.innerHTML += `
            <li>
                ${item.name} - ${item.price} جنيه
                <button onclick="removeItem(${i})">❌</button>
            </li>
        `;
    });

    cartTotal.innerText = total;
    cartCount.innerText = cart.length;
}

/* إزالة منتج */
window.removeItem = function(index) {
    cart.splice(index, 1);
    renderCart();
};

/* ===== Popup ===== */
function showPopup(text) {
    popup.innerText = text;
    popup.classList.add("show");
    setTimeout(() => {
        popup.classList.remove("show");
    }, 2000);
}

});
