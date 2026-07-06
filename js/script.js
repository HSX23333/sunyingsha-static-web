// 网站主要JavaScript功能
document.addEventListener('DOMContentLoaded', function() {
    
    // 返回顶部按钮功能
    const backToTopButton = document.getElementById('back-to-top');
    
    // 监听滚动事件
    window.addEventListener('scroll', function() {
        // 显示/隐藏返回顶部按钮
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
        
        // 导航栏滚动效果
        const navbar = document.querySelector('.navbar');
        if (window.pageYOffset > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.backgroundColor = '#ffffff';
        }
    });
    
    // 返回顶部点击事件
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 导航链接平滑滚动（仅在当前页面内的锚点）
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // 如果是锚点链接（以#开头）
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 70; // 考虑导航栏高度
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // 视频播放控制
    const videoButtons = document.querySelectorAll('.video-btn');
    videoButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除其他按钮的活跃状态
            videoButtons.forEach(btn => btn.classList.remove('active'));
            // 添加当前按钮的活跃状态
            this.classList.add('active');
            
            // 这里可以添加切换视频源的逻辑
            console.log('播放视频：', this.textContent);
        });
    });   
}); 