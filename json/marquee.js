// marquee.js
(function () {
  const track = document.querySelector('.marquee-track');
  // 如果页面上没有这个元素，直接退出，防止报错
  if (!track) return;

  const imgs = Array.from(track.children);
  const count = imgs.length; // 一组有 8 张

  // 1. 自动复制一组拼在后面（HTML里只需写一份）
  imgs.forEach(img => {
    const clone = img.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  let groupWidth = 0;
  let offset = 0;
  const speed = 0.8; // 滚动速度：数字越大越快
  let paused = false;

  // 2. 测量第一组的宽度（包含 margin-right）
  function measure() {
    let w = 0;
    for (let i = 0; i < count; i++) {
      const el = track.children[i];
      const style = getComputedStyle(el);
      const margin = parseFloat(style.marginRight) || 0;
      w += el.getBoundingClientRect().width + margin;
    }
    groupWidth = w;
  }

  // 3. 逐帧动画
  function step() {
    if (!paused && groupWidth > 0) {
      offset -= speed;
      // 滚过一组宽度后瞬间回位，实现无缝
      if (Math.abs(offset) >= groupWidth) {
        offset += groupWidth;
      }
      track.style.transform = `translateX(${offset}px)`;
    }
    requestAnimationFrame(step);
  }

  // 4. 等图片加载完后启动
  function init() {
    measure();
    requestAnimationFrame(step);
  }

  let loaded = 0;
  if (imgs.length === 0) {
    init();
  } else {
    imgs.forEach(img => {
      if (img.complete) {
        loaded++;
      } else {
        img.addEventListener('load', () => { if(++loaded === imgs.length) init(); });
        img.addEventListener('error', () => { if(++loaded === imgs.length) init(); });
      }
    });
    if (loaded === imgs.length) init();
  }

  // 5. 窗口缩放重新测量
  window.addEventListener('resize', measure);

  // 6. 悬停暂停
  const stage = document.querySelector('.marquee');
  if (stage) {
    stage.addEventListener('mouseenter', () => paused = true);
    stage.addEventListener('mouseleave', () => paused = false);
  }
})();

// 粒子连线特效
(function() {
  const canvas = document.getElementById('tech-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  let particles = [];

  // 配置
  const particleCount = 80; // 粒子数量（太多会卡）
  const connectionDistance = 120; // 连线距离
  const particleColor = 'rgba(79, 124, 255, 0.6)'; // 粒子颜色（科技蓝）

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // 粒子类
  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      // 速度 -0.5 到 0.5 之间
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 1.5 + 0.5;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      // 碰到边界反弹
      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = particleColor;
      ctx.fill();
    }
  }

  // 初始化粒子
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // 动画循环
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // 更新和绘制粒子
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // 绘制连线
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          // 距离越近，线越亮
          const opacity = 1 - (dist / connectionDistance);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(79, 124, 255, ${opacity * 0.3})`; // 调整这里的透明度
          ctx.lineWidth = 1;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
})();