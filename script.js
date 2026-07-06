/**
 * ALL TOOLS DOBLENG - Core Logic
 * Version 1.0
 * Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // === 1. STATE & DATA ===
    
    // Obfuscated PIN (080608)
    const getAdminPin = () => String.fromCharCode(48, 56, 48, 54, 48, 56);
    
    const toolsData = [
        // 3 Menu Utama
        { id: 'fake-ff', name: 'Fake FF', icon: 'fa-gamepad', desc: 'Buat SS profile FF palsu.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/canvas/fakeff', params: [{name: 'username', label: 'Username'}, {name: 'lobby', label: 'Teks Lobby'}] },
        { id: 'fake-ml', name: 'Fake ML', icon: 'fa-khanda', desc: 'Buat SS profile ML palsu.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/canvas/fakeml', params: [{name: 'avatar', label: 'URL Avatar'}, {name: 'username', label: 'Username'}, {name: 'rank', label: 'Rank Text'}, {name: 'border', label: 'Tipe Border (1-5)'}] },
        { id: 'fake-dana', name: 'Fake Dana', icon: 'fa-wallet', desc: 'SS Saldo Dana palsu.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/canvas/fake-dana', params: [{name: 'nominal', label: 'Nominal Saldo'}] },
        
        // Tools Lainnya
        { id: 'cek-kuota', name: 'Cek Kuota', icon: 'fa-wifi', desc: 'Cek sisa kuota internet.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/provider/cekkuota', params: [{name: 'msisdn', label: 'Nomor HP (MSISDN)'}] },
        { id: 'hd-video', name: 'HD Video', icon: 'fa-video', desc: 'Perjernih Video (Upload).', type: 'POST_FILE', endpoint: 'https://api.synoxcloud.xyz/edit/hd-video', payload: {resolution: "4k"}, params: [{name: 'file', label: 'Pilih Video', isFile: true}] },
        { id: 'hd-image', name: 'HD Image', icon: 'fa-image', desc: 'Perjernih Foto (Upload).', type: 'POST_FILE', endpoint: 'https://api.synoxcloud.xyz/edit/hd-image', params: [{name: 'file', label: 'Pilih Foto', isFile: true}] },
        { id: 'fake-dev', name: 'Fake Dev 1', icon: 'fa-id-card', desc: 'Card profile fake 1.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/canvas/fakedev', params: [{name: 'urlfoto', label: 'URL Foto'}, {name: 'text1', label: 'Teks Atas'}, {name: 'text2', label: 'Teks Bawah'}] },
        { id: 'fake-dev-2', name: 'Fake Dev 2', icon: 'fa-id-card-alt', desc: 'Card profile fake 2.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/canvas/fakedev-2', params: [{name: 'urlfoto', label: 'URL Foto'}, {name: 'teks', label: 'Teks Deskripsi'}] },
        { id: 'fake-call', name: 'Fake Call', icon: 'fa-phone-alt', desc: 'SS Panggilan palsu.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/canvas/fakecall', params: [{name: 'name', label: 'Nama Penelepon'}, {name: 'time', label: 'Waktu (mis: 12:00)'}, {name: 'pp', label: 'URL Foto Profil'}] },
        { id: 'web-apk', name: 'Web To APK', icon: 'fa-mobile-alt', desc: 'Convert Web ke APK.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/tools/web2apk', params: [{name: 'appName', label: 'Nama Aplikasi'}, {name: 'websiteUrl', label: 'URL Website'}] },
        { id: 'top4top', name: 'Top4Top Uploader', icon: 'fa-cloud-upload-alt', desc: 'Upload file ke cloud.', type: 'POST_FILE', endpoint: 'https://api.synoxcloud.xyz/uploader/top4top', params: [{name: 'file', label: 'Pilih File', isFile: true}] },
        { id: 'cek-pajak', name: 'Cek Pajak', icon: 'fa-file-invoice-dollar', desc: 'Cek data pajak.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/check/cekpajak', params: [{name: 'id', label: 'ID/Nomor Pajak'}] },
        { id: 'cek-pln', name: 'Tagihan PLN', icon: 'fa-bolt', desc: 'Cek tagihan listrik.', type: 'GET', endpoint: 'https://api.synoxcloud.xyz/check/cektagihanpln', params: [{name: 'idpel', label: 'ID Pelanggan PLN'}] },
        { id: 'text-video', name: 'Text To Video', icon: 'fa-film', desc: 'Generate Video dari Teks (AI).', type: 'AI_VIDEO', endpoint: 'https://api.synoxcloud.xyz/ai-generate/text-to-video', params: [{name: 'prompt', label: 'Deskripsi Video'}, {name: 'file', label: 'Upload Gambar Referensi', isFile: true}] }
    ];

    let currentActiveTool = null;

    // === 2. INIT & LOADING BAR ===
    document.getElementById('year').textContent = new Date().getFullYear();
    
    const checkMaintenanceStatus = () => {
        const isMaintenance = localStorage.getItem('dobleng_maintenance') === 'true';
        const maintenanceTime = localStorage.getItem('dobleng_maintenance_time') || '';
        
        if (isMaintenance) {
            document.getElementById('maintenance-screen').classList.remove('hidden');
            document.getElementById('maintenance-time-text').textContent = maintenanceTime ? `Dibuka kembali: ${maintenanceTime}` : '';
        } else {
            document.getElementById('maintenance-screen').classList.add('hidden');
        }
    };
    checkMaintenanceStatus();

    // Animasi Loading - FIXED BUG
    let progress = 0;
    const loadingBar = document.getElementById('loading-bar');
    const loadingInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            loadingBar.style.width = '100%';
            
            setTimeout(() => {
                const ls = document.getElementById('loading-screen');
                // Ini memastikan layar benar-benar hilang dari tampilan
                ls.classList.add('hidden');
            }, 500);
        } else {
            loadingBar.style.width = `${progress}%`;
        }
    }, 150);

    // === 3. NAVIGATION (SPA ROUTER) ===
    const app = {
        views: document.querySelectorAll('.view-section'),
        navigate: function(targetId) {
            this.views.forEach(view => view.classList.remove('active'));
            const targetView = document.getElementById(targetId);
            if(targetView) targetView.classList.add('active');
            
            document.getElementById('sidebar').classList.remove('active');
            document.getElementById('sidebar-overlay').classList.remove('active');

            if(targetId !== 'view-tool') {
                document.getElementById('tool-result').classList.add('hidden');
                document.getElementById('tool-form').reset();
            }

            document.querySelectorAll('.bottom-nav-item').forEach(item => {
                item.classList.remove('active');
                if(item.dataset.target === targetId) item.classList.add('active');
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };
    window.app = app;

    // Sidebar
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    
    document.getElementById('btn-sidebar-toggle').addEventListener('click', () => {
        sidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
    });
    const closeSidebar = () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    };
    document.getElementById('btn-sidebar-close').addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);

    document.querySelectorAll('[data-target]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            app.navigate(link.dataset.target);
        });
    });

    // === 4. RENDER TOOLS ===
    const renderTools = () => {
        const mainGrid = document.getElementById('main-tools-grid');
        const extendedGrid = document.getElementById('extended-tools-grid');
        const allToolsGrid = document.getElementById('all-tools-grid-full');
        
        mainGrid.innerHTML = '';
        extendedGrid.innerHTML = '';
        allToolsGrid.innerHTML = '';

        for(let i=0; i<3; i++) {
            mainGrid.appendChild(createToolCard(toolsData[i]));
        }
        
        const moreBtn = document.createElement('div');
        moreBtn.className = 'tool-card glass-card ripple';
        moreBtn.innerHTML = `
            <i class="fas fa-ellipsis-h tool-icon"></i>
            <h4 class="tool-name">Menu Lainnya</h4>
            <p class="tool-desc-short">Buka fitur lainnya</p>
        `;
        moreBtn.addEventListener('click', () => {
            extendedGrid.classList.toggle('hidden');
        });
        mainGrid.appendChild(moreBtn);

        for(let i=3; i<toolsData.length; i++) {
            extendedGrid.appendChild(createToolCard(toolsData[i]));
        }

        toolsData.forEach(tool => {
            allToolsGrid.appendChild(createToolCard(tool));
        });
    };

    const createToolCard = (tool) => {
        const card = document.createElement('div');
        card.className = 'tool-card glass-card ripple';
        card.innerHTML = `
            <i class="fas ${tool.icon} tool-icon"></i>
            <h4 class="tool-name">${tool.name}</h4>
            <p class="tool-desc-short">${tool.desc}</p>
        `;
        card.addEventListener('click', () => openTool(tool));
        return card;
    };

    renderTools();

    // === 5. TOOL EXECUTION ===
    const openTool = (tool) => {
        currentActiveTool = tool;
        document.getElementById('tool-active-title').textContent = tool.name;
        document.getElementById('tool-active-desc').textContent = tool.desc;
        document.getElementById('tool-active-icon').className = `fas ${tool.icon}`;
        
        const inputsContainer = document.getElementById('tool-inputs');
        inputsContainer.innerHTML = '';
        
        tool.params.forEach(param => {
            const group = document.createElement('div');
            group.className = 'input-group';
            
            const label = document.createElement('label');
            label.textContent = param.label;
            
            let input;
            if (param.isFile) {
                input = document.createElement('input');
                input.type = 'file';
                input.className = 'glass-input';
                input.id = `input-${param.name}`;
                input.name = param.name;
                input.required = true;
            } else {
                input = document.createElement('input');
                input.type = 'text';
                input.className = 'glass-input';
                input.id = `input-${param.name}`;
                input.name = param.name;
                input.placeholder = `Masukkan ${param.label.toLowerCase()}`;
                input.required = true;
            }
            
            group.appendChild(label);
            group.appendChild(input);
            inputsContainer.appendChild(group);
        });

        app.navigate('view-tool');
    };

    document.getElementById('tool-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const tool = currentActiveTool;
        const loading = document.getElementById('tool-loading');
        const resultArea = document.getElementById('tool-result');
        const resultContent = document.getElementById('result-content');
        
        loading.classList.remove('hidden');
        resultArea.classList.add('hidden');
        resultContent.innerHTML = '';

        try {
            let response, data;
            
            if (tool.type === 'AI_VIDEO') {
                const fileInput = document.getElementById('input-file').files[0];
                const prompt = document.getElementById('input-prompt').value;
                
                const fdTop = new FormData();
                fdTop.append('file', fileInput);
                
                resultContent.innerHTML = '<i>Sedang mengunggah gambar referensi...</i>';
                resultArea.classList.remove('hidden');
                
                const upRes = await fetch('https://api.synoxcloud.xyz/uploader/top4top', { method: 'POST', body: fdTop });
                const upData = await upRes.json();
                
                const imageUrl = upData.url || upData.result || upData.data; 
                if(!imageUrl) throw new Error("Gagal mengunggah gambar referensi.");
                
                resultContent.innerHTML = '<i>Gambar terunggah. Memproses AI Video...</i>';

                const aiUrl = new URL(tool.endpoint);
                aiUrl.searchParams.append('prompt', prompt);
                aiUrl.searchParams.append('image', imageUrl);
                
                response = await fetch(aiUrl);
                data = await response.json();
            } 
            else if (tool.type === 'GET') {
                const url = new URL(tool.endpoint);
                tool.params.forEach(p => {
                    const val = document.getElementById(`input-${p.name}`).value;
                    url.searchParams.append(p.name, val);
                });
                response = await fetch(url);
                data = await response.json();
            } 
            else if (tool.type === 'POST_FILE') {
                const formData = new FormData();
                tool.params.forEach(p => {
                    if(p.isFile) {
                        formData.append(p.name, document.getElementById(`input-${p.name}`).files[0]);
                    } else {
                        formData.append(p.name, document.getElementById(`input-${p.name}`).value);
                    }
                });
                
                if (tool.payload) {
                    for(let key in tool.payload) {
                        formData.append(key, tool.payload[key]);
                    }
                }

                response = await fetch(tool.endpoint, { method: 'POST', body: formData });
                data = await response.json();
            }

            renderOutput(data, resultContent);
            resultArea.classList.remove('hidden');

        } catch (error) {
            resultContent.innerHTML = `<span style="color:var(--danger)">Terjadi Kesalahan: ${error.message}</span>`;
            resultArea.classList.remove('hidden');
        } finally {
            loading.classList.add('hidden');
        }
    });

    const renderOutput = (data, container) => {
        container.innerHTML = `<pre style="white-space: pre-wrap;">${JSON.stringify(data, null, 2)}</pre>`;
        
        const stringData = JSON.stringify(data);
        const urlRegex = /(https?:\/\/[^\s]+(?:jpg|jpeg|png|mp4|webp))/gi;
        const matches = stringData.match(urlRegex);
        
        const btnDl = document.getElementById('btn-download');
        btnDl.classList.add('hidden');

        if (matches && matches.length > 0) {
            const mediaUrl = matches[0].replace('"', '');
            if(mediaUrl.endsWith('mp4')) {
                container.innerHTML += `<br><video controls src="${mediaUrl}" style="width:100%; border-radius:10px; margin-top:10px;"></video>`;
            } else {
                container.innerHTML += `<br><img src="${mediaUrl}" alt="Result" style="width:100%; border-radius:10px; margin-top:10px;">`;
            }
            
            btnDl.classList.remove('hidden');
            btnDl.onclick = () => window.open(mediaUrl, '_blank');
        }
    };

    // === 6. ADMIN PANEL ===
    const btnLogin = document.getElementById('btn-login-admin');
    const inputPin = document.getElementById('admin-pin');
    const errorText = document.getElementById('admin-error');

    btnLogin.addEventListener('click', () => {
        if(inputPin.value === getAdminPin()) {
            inputPin.value = '';
            errorText.classList.add('hidden');
            updateAdminDashboardStatus();
            app.navigate('view-admin-dashboard');
        } else {
            errorText.classList.remove('hidden');
        }
    });

    const updateAdminDashboardStatus = () => {
        const isMaintenance = localStorage.getItem('dobleng_maintenance') === 'true';
        const badge = document.getElementById('web-status-badge');
        if(isMaintenance) {
            badge.textContent = 'Maintenance / Mati';
            badge.className = 'badge offline';
        } else {
            badge.textContent = 'Aktif / Normal';
            badge.className = 'badge';
        }
    };

    document.getElementById('btn-web-off').addEventListener('click', () => {
        const timeInput = document.getElementById('maintenance-time-input').value;
        localStorage.setItem('dobleng_maintenance', 'true');
        localStorage.setItem('dobleng_maintenance_time', timeInput);
        updateAdminDashboardStatus();
        alert('Website berhasil dimatikan.');
        checkMaintenanceStatus();
    });

    document.getElementById('btn-web-on').addEventListener('click', () => {
        localStorage.setItem('dobleng_maintenance', 'false');
        localStorage.setItem('dobleng_maintenance_time', '');
        updateAdminDashboardStatus();
        alert('Website berhasil dihidupkan.');
        checkMaintenanceStatus();
    });

    // === 7. RIPPLE EFFECT ===
    document.addEventListener('click', function(e) {
        const target = e.target.closest('.ripple');
        if (!target) return;

        const circle = document.createElement('span');
        const diameter = Math.max(target.clientWidth, target.clientHeight);
        const radius = diameter / 2;

        const rect = target.getBoundingClientRect();
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${e.clientX - rect.left - radius}px`;
        circle.style.top = `${e.clientY - rect.top - radius}px`;
        circle.classList.add('ripple-span');

        const existing = target.querySelector('.ripple-span');
        if (existing) existing.remove();

        target.appendChild(circle);

        setTimeout(() => {
            circle.remove();
        }, 600);
    });
});
