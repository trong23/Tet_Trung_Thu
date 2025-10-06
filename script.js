/* ============== CẤU HÌNH NHANH ============== */
const STAR_COUNT = 140;            // số sao
const LANTERN_BASE = 16;           // số lồng đèn tạo sẵn
const WISHES = [
    'Chúc bạn nhỏ luôn vui vẻ 🎑',
    'Trăng rằm sáng tỏ, vạn sự hanh thông 🌕',
    'Gia đình ấm áp, yêu thương đủ đầy 💛',
    'Chúc bạn nhỏ công việc thuận lợi, tài lộc dồi dào 💼✨',
    'Chúc bạn nhỏ bình an – Hạnh phúc – May mắn đến với bạn nhỏ 🌟',
    'Chúc bạn nhỏ sớm đạt được tất cả mục tiêu',
    'Chúc bạn nhỏ luôn xinh đẹp và rạng rỡ như ánh trăng 🌙'
];

/* ============== SAO NỀN ============== */
(function createStars(){
    const frag = document.createDocumentFragment();
    for (let i=0;i<STAR_COUNT;i++){
        const s = document.createElement('div');
        s.className = 'star';
        s.style.left = Math.random()*100 + '%';
        s.style.top  = Math.random()*100 + '%';
        s.style.opacity = (0.3 + Math.random()*0.7).toFixed(2);
        s.style.animationDuration = (1.8 + Math.random()*2.4) + 's';
        s.style.animationDelay    = (Math.random()*2) + 's';
        s.style.zIndex = 0; // luôn ở nền sau cùng
        frag.appendChild(s);
    }
    document.body.appendChild(frag);
})();

/* ============== LỒNG ĐÈN BAY + CLICK RA LỜI CHÚC ============== */
function spawnLantern(leftPct){
    const l = document.createElement('div');
    l.className = 'lantern';
    l.style.left = (leftPct ?? Math.random()*100) + '%';
    const riseDur  = 11000 + Math.random()*7000;
    const swingDur = 3600  + Math.random()*1800;
    l.style.animationDuration = `${riseDur}ms, ${swingDur}ms`;
    l.style.zIndex = 1;
    l.addEventListener('animationiteration', (ev)=>{
        if (ev.animationName === 'rise') {
            l.style.left = Math.random()*100 + '%';
        }
    });
    // click vào lồng đèn -> mở modal với lời chúc ngẫu nhiên
    l.addEventListener('click', (e)=>{
        e.stopPropagation();
        // Cần truyền 'false' để biết không phải là thiệp có ảnh
        showModal('Lời chúc từ Lồng đèn', WISHES[Math.floor(Math.random()*WISHES.length)], false); 
    });
    document.body.appendChild(l);
}
for(let i=0;i<LANTERN_BASE;i++) spawnLantern();

// Sự kiện click vào nền để tạo lồng đèn mới
window.addEventListener('click', (e)=>{
    const isIcon = e.target.closest('.center-icons, .modal, #music-btn');
    if (!isIcon) {
        const left = (e.clientX / window.innerWidth) * 100;
        spawnLantern(left);
    }
});

/* ============== POPUP LỜI CHÚC & ICON ĐẶC BIỆT ============== */
// Lấy phần tử modal
const modal     = document.getElementById('modal');
const cardImageDiv = document.querySelector('.card-image');
const cardImg = document.getElementById('cardImg');
const titleEl = document.getElementById('modalTitle');
const textEl  = document.getElementById('modalText');
const closeBtn = document.getElementById('closeModal');

// 🌕 Hàm hiển thị popup lời chúc ngắn (dành cho lồng đèn)
function showModal(title, text, isCard = false) {
    if (isCard) {
        cardImageDiv.style.display = 'flex'; // Hiện ảnh
    } else {
        cardImageDiv.style.display = 'none'; // Ẩn ảnh
    }

    // đặt tiêu đề và lời chúc
    titleEl.textContent = title;
    textEl.innerHTML = `<p>${text}</p>`;
    
    // hiển thị popup
    modal.classList.add('show');
}

// Hàm hiển thị thiệp (dành cho icon)
function showCard(imgSrc, title, ...messages) {
    cardImg.src = imgSrc;
    titleEl.textContent = title;
    
    // nối các câu thành nhiều dòng
    const text = messages.map(line => `<p>${line}</p>`).join('');
    textEl.innerHTML = text;
    
    cardImageDiv.style.display = 'flex'; // Đảm bảo hiển thị ảnh
    modal.classList.add('show');
}

// 🧧 Xử lý đóng thiệp
closeBtn.addEventListener('click', () => {
    modal.classList.remove('show'); // ẩn thiệp khi bấm nút ✖
});

// Đóng thiệp khi click ra ngoài vùng thiệp
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

// 📸 Icon 1 – Lân Vàng
document.getElementById('icon1').addEventListener('click', e => {
    e.preventDefault();
    showCard(
        './img/supper_girl.jpg', // ảnh thiệp Lân
        'Lời chúc từ Lân Vàng 🦁','Biết ngay bạn nhỏ sẽ thích cái này mà !',
        'Nhìn bạn nhỏ như này thầy kỳ lân phán không nghèo được đâu 😂💛',
        'Chúc bạn nhỏ sự nghiệp, học tập hanh thông tiến tới thành công',
        'Chúc nếu sau bạn nhỏ không giàu thì chụp cái này quay lại toai bồi thường cho hihi',
        'Chúc bạn nhỏ Trung Thu vui vẻ, hạnh phúc',
    );
});

// 📸 Icon 2 – Bánh Trung Thu
document.getElementById('icon2').addEventListener('click', e => {
    e.preventDefault();
    showCard(
        './img/supper_girls.jpg', // ảnh thiệp Bánh
        'Tên thỏ thì phải chọn cái có con thỏ chứ nhỉ !! 🐇',
        'Lời chúc từ Bánh Trung Thu 🥮',
        'Bánh ngọt trao tay, gửi tặng niềm vui',
        'Trung Thu trọn vẹn, đoàn viên ngập tràn',
        'Chúc bạn nhỏ yêu thương, hạnh phúc và bình an 💛🌙',
        'Dù biết hơi thừa nhng chúc bạn nhỏ luôn xinh đẹp vui vẻ như ánh trăng rằm',
        'Trăng tròn viên mãn, hạnh phúc đong đầy. Chúc bạn nhỏ ngọt ngào, ấm áp bên người thân yêu! 💛🌙'
    );
});

/* ============== NÚT NHẠC ============== */
const bgm  = document.getElementById('bgm');
const mBtn = document.getElementById('music-btn');

mBtn.addEventListener('click', async ()=>{
    if (bgm.paused){ 
        try{ 
            await bgm.play(); 
            mBtn.textContent='⏸ Tạm dừng'; 
        }catch(e){
            console.error('Không thể tự động phát nhạc:', e);
            mBtn.textContent='🎵 Phát nhạc'; 
        } 
    }
    else { 
        bgm.pause(); 
        mBtn.textContent='🎵 Phát nhạc'; 
    }
});

// Tự động phát nhạc khi tải trang (cần tương tác người dùng)
window.addEventListener('load', async ()=>{
    try{ 
        await bgm.play(); 
        mBtn.textContent='⏸ Tạm dừng'; 
    }
    catch(e){ 
        // Lỗi thường xảy ra do chính sách tự động phát (autoplay policy)
        mBtn.textContent='🎵 Phát nhạc'; 
    }
});