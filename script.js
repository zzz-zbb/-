// 登录功能
 document.addEventListener('DOMContentLoaded', function() {
    // 登录表单提交
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // 模拟登录验证
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // 简单验证
            if (username && password) {
                // 登录成功，跳转到驾驶舱
                window.location.href = 'dashboard.html';
            } else {
                alert('请输入用户名和密码');
            }
        });
    }
    
    // 景点详情弹窗功能
    if (typeof openAttractionModal !== 'function') {
        window.openAttractionModal = function(id) {
            const modal = document.getElementById('attractionModal');
            const modalTitle = document.getElementById('modalTitle');
            const modalContent = document.getElementById('modalContent');
            
            // 模拟景点数据
            const attractions = {
                1: {
                    name: '长城',
                    description: '长城是中国古代的伟大防御工程，是世界文化遗产之一。它始建于春秋战国时期，是中国古代劳动人民智慧和勇气的象征。',
                    visitors: '3,245',
                    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Great%20Wall%20of%20China%20cultural%20heritage%20site&image_size=landscape_16_9'
                },
                2: {
                    name: '故宫',
                    description: '故宫又称紫禁城，是中国明清两代的皇家宫殿，是世界上现存规模最大、保存最为完整的木质结构古建筑之一。',
                    visitors: '2,890',
                    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Forbidden%20City%20Beijing%20cultural%20heritage%20site&image_size=landscape_16_9'
                },
                3: {
                    name: '兵马俑',
                    description: '秦始皇兵马俑是中国古代大型陶俑，被誉为"世界第八大奇迹"，是中国古代辉煌文明的象征。',
                    visitors: '2,156',
                    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Terracotta%20Army%20Xi%27an%20cultural%20heritage%20site&image_size=landscape_16_9'
                },
                4: {
                    name: '黄山',
                    description: '黄山是中国著名的山岳风景区，以奇松、怪石、云海、温泉"四绝"著称于世，是世界文化与自然双重遗产。',
                    visitors: '1,876',
                    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huangshan%20Mountain%20cultural%20heritage%20site&image_size=landscape_16_9'
                }
            };
            
            const attraction = attractions[id];
            if (attraction) {
                modalTitle.textContent = attraction.name + ' 详情';
                modalContent.innerHTML = `
                    <div class="attraction-detail">
                        <div class="attraction-image">
                            <img src="${attraction.image}" alt="${attraction.name}">
                        </div>
                        <div class="attraction-info">
                            <p><strong>今日游客：</strong>${attraction.visitors}</p>
                            <p><strong>景点介绍：</strong>${attraction.description}</p>
                            <div class="attraction-stats">
                                <div class="stat-item">
                                    <span class="stat-value">4.9</span>
                                    <span class="stat-label">游客评分</span>
                                </div>
                                <div class="stat-item">
                                    <span class="stat-value">98%</span>
                                    <span class="stat-label">满意度</span>
                                </div>
                                <div class="stat-item">
                                    <span class="stat-value">1.2km</span>
                                    <span class="stat-label">游览路线</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                modal.classList.add('active');
            }
        };
    }
    
    if (typeof closeAttractionModal !== 'function') {
        window.closeAttractionModal = function() {
            const modal = document.getElementById('attractionModal');
            modal.classList.remove('active');
        };
    }
    
    // 点击弹窗外部关闭
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('attractionModal');
        if (modal && e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // 管理后台表单提交
    const adminForm = document.querySelector('.admin-form');
    if (adminForm) {
        adminForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // 模拟保存操作
            alert('数据保存成功！');
        });
    }
    
    // 绘制简单的游客趋势图表
    const visitorChart = document.getElementById('visitorChart');
    if (visitorChart) {
        const ctx = visitorChart.getContext('2d');
        
        // 模拟数据
        const labels = ['1月', '2月', '3月', '4月', '5月', '6月'];
        const data = [8500, 9200, 10500, 11800, 12500, 14200];
        
        // 绘制简单的折线图
        ctx.clearRect(0, 0, visitorChart.width, visitorChart.height);
        
        // 绘制网格
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 5; i++) {
            const y = (i * visitorChart.height) / 5;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(visitorChart.width, y);
            ctx.stroke();
        }
        
        // 绘制数据线
        ctx.strokeStyle = '#00b4d8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        const maxData = Math.max(...data);
        const minData = Math.min(...data);
        const dataRange = maxData - minData;
        
        for (let i = 0; i < data.length; i++) {
            const x = (i * visitorChart.width) / (data.length - 1);
            const y = visitorChart.height - ((data[i] - minData) / dataRange) * visitorChart.height;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
        
        // 绘制数据点
        ctx.fillStyle = '#00b4d8';
        for (let i = 0; i < data.length; i++) {
            const x = (i * visitorChart.width) / (data.length - 1);
            const y = visitorChart.height - ((data[i] - minData) / dataRange) * visitorChart.height;
            
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // 初始化高德三维地图
    const mapContainer = document.getElementById('map');
    if (mapContainer && typeof AMap !== 'undefined') {
        // 创建地图实例
        const map = new AMap.Map('map', {
            center: [116.404, 39.915], // 默认北京
            zoom: 13,
            pitch: 60, // 俯仰角度
            viewMode: '3D', // 启用3D模式
            buildingAnimation: true, // 建筑动画
            showBuildingBlock: true, // 显示建筑
            terrain: true // 显示地形
        });
        
        // 添加控件
        map.addControl(new AMap.Scale());
        map.addControl(new AMap.ToolBar({
            position: 'RB',
            liteStyle: true
        }));
        
        // 景点数据
        const attractions = [
            { name: '长城', location: [116.0579, 40.4319], visitors: 3245 },
            { name: '故宫', location: [116.3972, 39.9163], visitors: 2890 },
            { name: '兵马俑', location: [109.2790, 34.3868], visitors: 2156 },
            { name: '黄山', location: [118.1757, 30.1333], visitors: 1876 }
        ];
        
        // 添加景点标记
        attractions.forEach(attraction => {
            const marker = new AMap.Marker({
                position: attraction.location,
                title: attraction.name,
                icon: new AMap.Icon({
                    size: new AMap.Size(30, 30),
                    image: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_b.png',
                    imageSize: new AMap.Size(30, 30)
                }),
                animation: 'AMAP_ANIMATION_DROP'
            });
            
            marker.setMap(map);
            
            // 添加信息窗口
            const infoWindow = new AMap.InfoWindow({
                content: `
                    <div style="padding: 10px; border-radius: 8px; background-color: rgba(15, 23, 42, 0.9); color: white; border: 1px solid #00b4d8;">
                        <h3 style="margin: 0 0 10px 0; color: #00b4d8;">${attraction.name}</h3>
                        <p style="margin: 0; font-size: 14px;">今日游客: ${attraction.visitors}</p>
                    </div>
                `,
                size: new AMap.Size(200, 80)
            });
            
            marker.on('click', function() {
                infoWindow.open(map, attraction.location);
            });
        });
        
        // 地图加载完成后添加动画效果
        map.on('complete', function() {
            // 相机动画
            map.setCamera({
                position: [116.404, 39.915],
                pitch: 70,
                zoom: 14,
                rotation: 0,
                animation: {
                    duration: 2000,
                    easing: 'ease-in-out'
                }
            });
        });
    }
    
    // 添加景点详情样式
    const style = document.createElement('style');
    style.textContent = `
        .attraction-detail {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        
        .attraction-image img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .attraction-info {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .attraction-info p {
            margin: 0;
            line-height: 1.5;
            color: var(--text-color);
        }
        
        .attraction-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
            margin-top: 10px;
        }
        
        .stat-item {
            background-color: var(--card-background-light);
            padding: 15px;
            border-radius: 6px;
            text-align: center;
            border: 1px solid var(--border-color);
            box-shadow: var(--shadow-sm);
        }
        
        .stat-item .stat-value {
            display: block;
            font-size: 20px;
            font-weight: 600;
            color: var(--secondary-color);
            margin-bottom: 5px;
            text-shadow: 0 0 5px rgba(0, 180, 216, 0.3);
        }
        
        .stat-item .stat-label {
            font-size: 12px;
            color: var(--light-text);
        }
    `;
    document.head.appendChild(style);
});