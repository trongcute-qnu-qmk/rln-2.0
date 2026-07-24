document.addEventListener('DOMContentLoaded', () => {
    // 1. Ratio Buttons
    const ratioBtns = document.querySelectorAll('.ratio-btn');
    ratioBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            ratioBtns.forEach(b => {
                b.classList.remove('active');
                b.classList.replace('border-accent', 'border-white/10');
                b.classList.replace('text-accent', 'text-gray-400');
            });
            btn.classList.add('active');
            btn.classList.replace('border-white/10', 'border-accent');
            btn.classList.replace('text-gray-400', 'text-accent');
        });
    });

    // 2. Advanced Panel Toggle
    const toggleAdv = document.getElementById('toggle-advanced');
    const advPanel = document.getElementById('advanced-panel');
    const advIcon = document.getElementById('adv-icon');
    
    toggleAdv.addEventListener('click', () => {
        advPanel.classList.toggle('hidden');
        if (advPanel.classList.contains('hidden')) {
            advIcon.classList.replace('bx-chevron-up', 'bx-chevron-down');
        } else {
            advIcon.classList.replace('bx-chevron-down', 'bx-chevron-up');
        }
    });

    // 3. Template Textarea
    const textarea = document.getElementById('video-desc');

    // --- TEMPLATE LIBRARY MODAL LOGIC ---
    const btnOpenTemplates = document.getElementById('btn-open-templates');
    const btnCloseTemplates = document.getElementById('btn-close-templates');
    const btnApplyTemplates = document.getElementById('btn-apply-templates');
    const selectedCountDisplay = document.getElementById('selected-count');
    const templateModal = document.getElementById('template-modal');
    const templateContainer = document.getElementById('template-categories');

    let selectedTemplates = [];

    btnOpenTemplates.addEventListener('click', () => {
        templateModal.classList.remove('hidden');
    });

    const closeTemplateModal = () => {
        templateModal.classList.add('hidden');
        // Reset selections when closed without applying
        selectedTemplates = [];
        updateSelectionUI();
    };
    btnCloseTemplates.addEventListener('click', closeTemplateModal);

    const allTemplates = {
        "Marketing & Bán hàng": ["💄 Quảng cáo mỹ phẩm", "👕 Quảng cáo thời trang", "👟 Quảng cáo giày dép", "💍 Quảng cáo trang sức", "⌚ Quảng cáo đồng hồ", "📱 Quảng cáo điện thoại", "💻 Quảng cáo laptop", "🎧 Quảng cáo phụ kiện", "🛒 Quảng cáo Shopee", "🟠 Quảng cáo TikTok Shop", "🛍️ Quảng cáo Lazada", "📦 Giới thiệu sản phẩm", "🎁 Video Flash Sale", "🔥 Video Viral"],
        "TikTok / Reels / Shorts": ["📱 Video TikTok", "🎵 Video xu hướng", "😂 Video hài", "💃 Video Dance", "🎥 POV", "✨ Before & After", "🎞️ Storytelling", "❤️ Video cảm xúc", "🎯 Hook 3 giây đầu", "⚡ Video Viral 10s"],
        "Ẩm thực": ["🍜 Review quán ăn", "☕ Review quán cà phê", "🍔 Fast Food", "🍣 Nhà hàng", "🍹 Đồ uống", "🍰 Bánh ngọt", "🍳 Nấu ăn", "👨🍳 Food Cinematic"],
        "Bất động sản": ["🏠 Nhà phố", "🏢 Chung cư", "🌳 Biệt thự", "🏡 Homestay", "🏖️ Resort", "🏨 Khách sạn", "📍 Giới thiệu dự án", "🚁 Flycam"],
        "Xe cộ": ["🚗 Ô tô", "🏍️ Xe máy", "🚲 Xe đạp", "⚡ Xe điện", "🚘 Review xe", "🏎️ Cinematic Car"],
        "Doanh nghiệp": ["🏢 Giới thiệu công ty", "👨💼 Giới thiệu CEO", "👥 Tuyển dụng", "🎯 Branding", "📊 Corporate"],
        "Giáo dục": ["📖 Khóa học", "🧑🏫 Giáo viên", "📚 Bài giảng", "🎒 Sinh viên", "🏫 Trường học"],
        "Y tế": ["🩺 Phòng khám", "🏥 Bệnh viện", "💊 Nhà thuốc", "🦷 Nha khoa", "👩⚕️ Bác sĩ"],
        "Fitness": ["🏋️ Gym", "🧘 Yoga", "🏃 Chạy bộ", "🥗 Healthy", "💪 Body Transformation"],
        "Du lịch": ["✈️ Travel Vlog", "🏝️ Biển", "🏔️ Núi", "🌇 Thành phố", "🚆 Road Trip"],
        "Nghệ thuật & Game": ["🎨 Digital Art", "🖼️ Triển lãm", "🎭 Điện ảnh", "🎼 Âm nhạc", "🎮 Gaming", "🕹️ Livestream", "⚔️ Fantasy", "👾 Esports"],
        "Tài chính & Công nghệ": ["📈 Chứng khoán", "💰 Đầu tư", "₿ Crypto", "🏦 Ngân hàng", "🤖 AI", "💻 Laptop", "📱 Smartphone", "🖥️ PC", "🎧 Gadget"],
        "Phong cách quay": ["🎥 Cinematic", "📱 TikTok", "📺 TVC", "🎬 Netflix", "📸 Vlog", "🚁 Drone", "👀 POV", "🎤 Interview", "📹 Documentary", "🎞️ Slow Motion"],
        "Phong cách hình ảnh": ["🌞 Ánh sáng ban ngày", "🌇 Golden Hour", "🌃 Ban đêm", "🌧️ Trời mưa", "❄️ Tuyết", "🌸 Anime", "📷 DSLR", "🎞️ Film Look", "✨ Luxury", "💎 Premium"],
        "Nhân vật AI": ["👩 Nữ trẻ", "👨 Nam trẻ", "👵 Người lớn tuổi", "👶 Trẻ em", "🧑💼 Doanh nhân", "👨⚕️ Bác sĩ", "👮 Cảnh sát", "👨🍳 Đầu bếp", "🏋️ Huấn luyện viên", "👗 Fashion Model"]
    };

    // Render Categories
    for (const [category, items] of Object.entries(allTemplates)) {
        const catDiv = document.createElement('div');
        catDiv.className = 'h-max mb-6 bg-white/5 p-4 rounded-2xl border border-white/10';
        
        let itemsHtml = items.map(item => `<button class="lib-tag w-full text-left text-xs bg-black/40 hover:bg-white/10 border border-white/5 hover:border-white/30 rounded-xl px-3 py-2 text-gray-400 transition-all truncate" data-value="${item}">${item}</button>`).join('');
        
        catDiv.innerHTML = `<h3 class="text-sm font-bold text-accent mb-3">${category}</h3><div class="flex flex-col gap-2">${itemsHtml}</div>`;
        templateContainer.appendChild(catDiv);
    }

    const updateSelectionUI = () => {
        document.querySelectorAll('.lib-tag').forEach(tag => {
            const val = tag.getAttribute('data-value');
            if (selectedTemplates.includes(val)) {
                tag.classList.replace('bg-black/40', 'bg-accent/20');
                tag.classList.replace('border-white/5', 'border-accent');
                tag.classList.replace('text-gray-400', 'text-white');
                tag.classList.replace('hover:bg-white/10', 'hover:bg-accent/30');
                tag.classList.replace('hover:border-white/30', 'hover:border-accent');
            } else {
                tag.classList.replace('bg-accent/20', 'bg-black/40');
                tag.classList.replace('border-accent', 'border-white/5');
                tag.classList.replace('text-white', 'text-gray-400');
                tag.classList.replace('hover:bg-accent/30', 'hover:bg-white/10');
                tag.classList.replace('hover:border-accent', 'hover:border-white/30');
            }
        });
        selectedCountDisplay.innerText = 'Đã chọn: ' + selectedTemplates.length + '/5';
    };

    // Handle Library Tag Click (Multi-select up to 5)
    document.querySelectorAll('.lib-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            const val = tag.getAttribute('data-value');
            if (selectedTemplates.includes(val)) {
                // Deselect
                selectedTemplates = selectedTemplates.filter(t => t !== val);
            } else {
                // Select
                if (selectedTemplates.length >= 5) {
                    alert('Bạn chỉ có thể chọn tối đa 5 thẻ mẫu!');
                    return;
                }
                selectedTemplates.push(val);
            }
            updateSelectionUI();
        });
    });

    // Handle Apply Button
    btnApplyTemplates.addEventListener('click', () => {
        if (selectedTemplates.length > 0) {
            const currentText = textarea.value.trim();
            const prefix = currentText ? currentText + ', ' : 'Video phong cách: ';
            textarea.value = prefix + selectedTemplates.join(', ') + ', chất lượng 8k, ánh sáng đẹp.';
        }
        closeTemplateModal();
    });

    // 4. AI Optimize Button
    const btnOptimize = document.getElementById('btn-optimize');
    btnOptimize.addEventListener('click', () => {
        if (!textarea.value.trim()) {
            alert('Vui lòng nhập vài từ mô tả trước khi nhờ AI tối ưu!');
            return;
        }
        
        const originalText = textarea.value;
        textarea.value = '✨ AI đang tối ưu mô tả của bạn...';
        btnOptimize.disabled = true;
        
        setTimeout(() => {
            textarea.value = `(Đã tối ưu) ${originalText}, cinematic lighting, 8k resolution, ultra realistic, highly detailed, smooth motion, professional color grading, depth of field.`;
            btnOptimize.disabled = false;
        }, 1500);
    });

    // 5. Drag & Drop Upload
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const imageList = document.getElementById('image-list');

    dropZone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        if(e.target.files.length > 0) {
            dropZone.classList.add('hidden');
            imageList.classList.remove('hidden');
            imageList.innerHTML = '';
            
            const files = Math.min(e.target.files.length, 5);
            for(let i = 0; i < files; i++) {
                const div = document.createElement('div');
                div.className = 'w-16 h-16 rounded-xl bg-gray-800 border border-white/20 flex items-center justify-center shrink-0 overflow-hidden';
                div.innerHTML = `<img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=200&auto=format&fit=crop" class="w-full h-full object-cover">`;
                imageList.appendChild(div);
            }
            
            if(files < 5) {
                const addBtn = document.createElement('div');
                addBtn.className = 'w-16 h-16 rounded-xl border border-dashed border-white/20 flex items-center justify-center shrink-0 cursor-pointer hover:bg-white/5';
                addBtn.innerHTML = `<i class='bx bx-plus text-xl text-gray-400'></i>`;
                addBtn.addEventListener('click', () => fileInput.click());
                imageList.appendChild(addBtn);
            }
        }
    });

    // 6. Generate Video Logic
    const btnGenerate = document.getElementById('btn-generate');
    const emptyState = document.getElementById('empty-state');
    const loadingState = document.getElementById('loading-state');
    const resultState = document.getElementById('result-state');
    const progressBar = document.getElementById('progress-bar');
    const resultVideo = document.getElementById('result-video');
    const tokenCount = document.getElementById('token-count');
    const successMascot = document.getElementById('success-mascot');
    const countdownTimer = document.getElementById('countdown-timer');
    const progressPercent = document.getElementById('progress-percent');
    const demoToggle = document.getElementById('demo-mode-toggle');
    
    // --- DATA PERSISTENCE & SAAS TOKENS ---
    // 1. Khởi tạo/Lấy Device ID duy nhất
    let deviceId = localStorage.getItem('rick_device_id');
    if (!deviceId) {
        deviceId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('rick_device_id', deviceId);
    }
    
    // 2. Lấy số dư Token từ Backend (SaaS Logic)
    let tokens = 0;
    let maxTokens = 5;
    
    async function fetchUserTokens() {
        try {
            const res = await fetch(`http://localhost:3000/api/user/${deviceId}`);
            const data = await res.json();
            tokens = data.tokens;
            maxTokens = data.maxTokens || 5;
            tokenCount.innerText = `${tokens} / ${maxTokens}`;
        } catch (error) {
            console.error('Không thể tải Token:', error);
            tokenCount.innerText = `? / ?`;
        }
    }
    fetchUserTokens(); // Gọi ngay khi load trang

    const savedDesc = localStorage.getItem('rick_video_desc');
    if (savedDesc) {
        textarea.value = savedDesc;
    }

    textarea.addEventListener('input', () => {
        localStorage.setItem('rick_video_desc', textarea.value);
    });

    const updateStep = (progress) => {
        progressBar.style.width = `${progress}%`;
        progressPercent.innerText = `${progress}%`;
        
        let stepNum = 1;
        if (progress >= 25) stepNum = 2;
        if (progress >= 50) stepNum = 3;
        if (progress >= 75) stepNum = 4;
        if (progress >= 100) stepNum = 5;

        for (let i = 1; i <= 4; i++) {
            const el = document.getElementById(`step-${i}`);
            if (!el) continue;
            
            if (i < stepNum) {
                el.classList.add('completed', 'active');
                el.classList.remove('opacity-30');
                el.querySelector('i').className = 'bx bxs-check-circle text-lg step-icon text-green-500';
            } else if (i === stepNum && progress < 100) {
                el.classList.add('active');
                el.classList.remove('opacity-30', 'completed');
                el.querySelector('i').className = 'bx bx-loader-alt bx-spin text-lg step-icon text-accent';
            } else {
                el.classList.remove('active', 'completed');
                el.classList.add('opacity-30');
                el.querySelector('i').className = 'bx bx-circle text-lg step-icon';
            }
        }
    };

    btnGenerate.addEventListener('click', async () => {
        if (!textarea.value.trim() && imageList.classList.contains('hidden')) {
            alert('Vui lòng tải ảnh lên hoặc nhập mô tả!');
            return;
        }

        if (tokens <= 0) {
            alert('Bạn đã hết lượt tạo hôm nay!');
            return;
        }

        emptyState.classList.add('hidden');
        resultState.classList.add('hidden');
        successMascot.classList.add('hidden');
        loadingState.classList.remove('hidden');
        progressBar.style.width = '0%';
        progressPercent.innerText = '0%';
        countdownTimer.innerText = '00:15'; // Demo estimation
        
        // Reset steps
        [1,2,3,4].forEach(i => {
            const step = document.getElementById(`step-${i}`);
            step.className = 'step flex items-center gap-3 opacity-30 transition-opacity duration-300';
            step.querySelector('i').className = 'bx bx-circle text-lg step-icon';
        });

        try {
            // 1. Gửi yêu cầu tạo video lên Backend
            const res = await fetch('http://localhost:3000/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    prompt: textarea.value,
                    deviceId: deviceId, // Gửi lên máy chủ để xác thực token
                    isDemoMode: demoToggle ? demoToggle.checked : false, // Demo flag
                    ratio: '9:16' // For demo
                })
            });
            const data = await res.json();
            
            if (data.error) throw new Error(data.error);

            const jobId = data.jobId;
            let timeLeft = 15;

            // Timer display
            const timerInterval = setInterval(() => {
                timeLeft--;
                if(timeLeft >= 0) {
                    countdownTimer.innerText = '00:' + timeLeft.toString().padStart(2, '0');
                }
            }, 1000);

            // 2. Polling trạng thái liên tục
            const pollInterval = setInterval(async () => {
                const statusRes = await fetch(`http://localhost:3000/api/status/${jobId}`);
                const statusData = await statusRes.json();

                updateStep(statusData.progress);

                if (statusData.status === 'completed') {
                    clearInterval(pollInterval);
                    clearInterval(timerInterval);
                    
                    // Cập nhật giao diện thành công
                    setTimeout(() => {
                        loadingState.classList.add('hidden');
                        resultState.classList.remove('hidden');
                        successMascot.classList.remove('hidden');
                        
                        // Đẩy Link Video MP4 thật ra màn hình
                        resultVideo.src = statusData.resultUrl;
                        resultVideo.load();
                        resultVideo.play().catch(e => console.log('Autoplay prevented'));
                        
                        
                        // Cập nhật Token từ Backend trả về
                        if (data.remainingTokens !== undefined) {
                            tokens = data.remainingTokens;
                            tokenCount.innerText = `${tokens} / ${maxTokens}`;
                        }
                    }, 500);
                }
            }, 1000);

        } catch (error) {
            console.error('Lỗi khi gọi API:', error);
            alert(error.message || 'Lỗi kết nối đến máy chủ Backend!');
            loadingState.classList.add('hidden');
            emptyState.classList.remove('hidden');
        }
    });
});
