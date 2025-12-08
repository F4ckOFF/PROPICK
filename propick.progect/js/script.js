class InfiniteSlider {
  constructor(container) {
    this.slider = container.querySelector('.slider');
    this.slides = container.querySelectorAll('.slide');
    this.prevBtn = container.querySelector('.prev-btn');
    this.nextBtn = container.querySelector('.next-btn');
    this.currentIndex = 2;
    this.isAnimating = false;
    
    this.init();
  }
  
  init() {
    this.updateSlidePositions();
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());
    this.addSwipeSupport();
    window.addEventListener('resize', () => this.handleResize());
  }
  
  updateSlidePositions() {
    this.slides.forEach(slide => {
      slide.classList.remove('active', 'prev', 'next', 'hidden', 'hidden-right');
    });
    
    const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    const nextIndex = (this.currentIndex + 1) % this.slides.length;
    const hiddenLeftIndex = (this.currentIndex - 2 + this.slides.length) % this.slides.length;
    const hiddenRightIndex = (this.currentIndex + 2) % this.slides.length;
    
    this.slides[this.currentIndex].classList.add('active');
    this.slides[prevIndex].classList.add('prev');
    this.slides[nextIndex].classList.add('next');
    this.slides[hiddenLeftIndex].classList.add('hidden');
    this.slides[hiddenRightIndex].classList.add('hidden-right');
  }
  
  next() {
    if (this.isAnimating) return;
    
    this.isAnimating = true;
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.updateSlidePositions();
    setTimeout(() => {
      this.isAnimating = false;
    }, 300);
  }
  
  prev() {
    if (this.isAnimating) return;
    
    this.isAnimating = true;
    this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.updateSlidePositions();
    setTimeout(() => {
      this.isAnimating = false;
    }, 300);
  }
  
  addSwipeSupport() {
    let startX = 0;
    let endX = 0;
    
    this.slider.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });
    
    this.slider.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      this.handleSwipe(startX, endX);
    });
  }
  
  handleSwipe(startX, endX) {
    const diff = startX - endX;
    const swipeThreshold = 50;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        this.next();
      } else {
        this.prev();
      }
    }
  }
  
  handleResize() {
    this.updateSlidePositions();
  }
  startAutoPlay(interval = 5000) {
    this.autoPlayInterval = setInterval(() => {
      this.next();
    }, interval);
  }
  
  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const sliderContainer = document.querySelector('.slider-container');
  if (sliderContainer) {
    const slider = new InfiniteSlider(sliderContainer);
    
    slider.startAutoPlay();
    
    sliderContainer.addEventListener('mouseenter', () => slider.stopAutoPlay());
    sliderContainer.addEventListener('mouseleave', () => slider.startAutoPlay());
  }
});
function toggleIcon(element) {
    element.classList.toggle('active');
    if (element.classList.contains('active')) {
        element.src = "images/icons/galka.svg";
    } else {
        element.src = "images/icons/plus.svg";
    }
}
function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9 &&
    rect.bottom >= 0
  );
}

function handleScrollAnimation() {
  const elements = document.querySelectorAll('.fade-in');
  
  elements.forEach(element => {
    if (isElementInViewport(element)) {
      element.classList.add('visible');
    }
  });
}

document.addEventListener('DOMContentLoaded', function() {
  // Добавляем классы fade-in к элементам, которые должны появляться при скролле
  const elementsToAnimate = document.querySelectorAll('.catalog-card, .pop-card, .title-area, .about, .sponsors-area');
  elementsToAnimate.forEach(element => {
    element.classList.add('fade-in');
  });
  
  // Запускаем проверку сразу после загрузки
  handleScrollAnimation();
});

window.addEventListener('scroll', handleScrollAnimation);