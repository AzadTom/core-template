export function approachLabels({ Matter, ScrollTrigger, signal }) {
  const APPROACH_LABELS_CONTAINER_ID = 'approach_labels-container';
  const APPROACH_MATTER_DISABLED_CLASS = 'approach--matter-disabled';

  function getMatterElements() {
      const labelContainer = document.getElementById(APPROACH_LABELS_CONTAINER_ID);

      return {
          labelContainer,
          approachSection: labelContainer?.closest('.approach') || null,
      };
  }

  function setMatterLayoutState(isEnabled) {
      const { labelContainer, approachSection } = getMatterElements();

      if (approachSection) {
          approachSection.classList.toggle(APPROACH_MATTER_DISABLED_CLASS, !isEnabled);
      }

      if (labelContainer) {
          labelContainer.setAttribute('aria-hidden', String(!isEnabled));
      }
  }

  function initDroppingLabels() {
      if (typeof Matter === 'undefined') {
          console.info('Matter.js skipped: library unavailable');
          return false;
      }

      const { Engine, Render, Runner, World, Bodies } = Matter;

      // Create engine and world
      const engine = Engine.create();
      const { world } = engine;

      const { labelContainer } = getMatterElements();

      if (!labelContainer) {
          return false;
      }

      // Create renderer
      const render = Render.create({
          element: labelContainer,
          engine: engine,
          options: {
              width: labelContainer.clientWidth,
              height: 450,
              wireframes: false,
              background: 'transparent'
          },
      });

      // Resize event listener
      window.addEventListener('resize', () => {
          render.canvas.width = labelContainer.clientWidth;
          render.options.width = labelContainer.clientWidth;
      }, { signal });

      // Create a Matter.js Runner but don't start it yet
      const runner = Runner.create();
      signal.addEventListener('abort', () => {
          Runner.stop(runner);
          Render.stop(render);
          Engine.clear(engine);
          render.canvas.remove();
      }, { once: true });

      // Create ground
      const ground = Bodies.rectangle(
          labelContainer.clientWidth / 2,  // Centered X
          430,
          labelContainer.clientWidth,
          45,
          { isStatic: true }
      );

      World.add(world, ground);

      // Rounding labels
      function drawRoundedRect(ctx, x, y, width, height, radius) {
          ctx.beginPath();
          ctx.moveTo(x + radius, y);
          ctx.lineTo(x + width - radius, y);
          ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
          ctx.lineTo(x + width, y + height - radius);
          ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
          ctx.lineTo(x + radius, y + height);
          ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
          ctx.lineTo(x, y + radius);
          ctx.quadraticCurveTo(x, y, x + radius, y);
          ctx.closePath();
      }

      // Function to drop rectangles
      function dropRectangle() {
          const words = [
              'Digital Strategy', 'Tech Stack Selection', 'UI/UX Audit', 'API & Integration Strategy', 'Shopify',
              'Magento 2', 'Big Commerce', 'WooCommerce', 'Cross-platform Migration', 'Payment Gateway Integration',
              'API and Microservices', 'Custom Web', 'CRM and ERP development', 'AI & Automation', 'Native Apps',
              'Cross-Platform', 'PWAs & Hybrid Apps', 'Security Audits', 'PageSpeed Optimization',
              'Accessibility Compliance', 'CI/CD Pipelines', 'Kubernetes & Docker', 'Monitoring & Logging', 'AWS',
              'Azure', 'Digital Ocean'
          ];

          const backgrounds = [
              '#E5E5E5',
              'linear-gradient(90deg, #D8E5EE, #C4DFEC, #D0FEF1)',
              'linear-gradient(90deg, #DFEDF5, #E3E0F1, #D4DFFD)',
              'linear-gradient(90deg, #E9F2F9, #E9F2F9 63%, #FFFFFF)',
              'linear-gradient(90deg, #D8E5EE, #EFF6D4)',
              '#FFFFFF',
          ];

          const labels = createLabels(words, backgrounds);
          World.add(world, labels);

          renderLabels(labels);
      }

      // Measure word length
      function getTextWidth(text) {
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          context.font = "16px 'Graphik Web'";
          return context.measureText(text).width;
      }

      // Function to create labels
      function createLabels(words, backgrounds) {
          return words.map((word, index) => {
              const customWidth = getTextWidth(word) + 32;
              const customHeight = 45;

              const label = Bodies.rectangle(
                  Math.random() * (labelContainer.clientWidth - 150) + 75,
                  50 + index * 10,
                  customWidth,
                  customHeight,
                  {
                      friction: 0.7,
                      restitution: 0.3,
                      density: 20
                  }
              );

              label.customWidth = customWidth;
              label.customHeight = customHeight;
              label.word = word;
              label.background = getRandomBackground(backgrounds);

              return label;
          });
      }

      // Function to get a random background
      function getRandomBackground(backgrounds) {
          return backgrounds[Math.floor(Math.random() * backgrounds.length)];
      }

      // Function to render labels on canvas
      function renderLabels(labels) {
          (function renderText() {
              requestAnimationFrame(renderText);

              const ctx = render.context;
              ctx.clearRect(0, 0, render.options.width, render.options.height);

              labels.forEach(label => {
                  drawLabel(ctx, label);
              });
          })();
      }

      // Function to draw a single label
      function drawLabel(ctx, label) {
          const width = label.customWidth;
          const height = label.customHeight;

          ctx.save();

          // Move context to the center of the object
          ctx.translate(label.position.x, label.position.y);

          // Rotate context according to the object's angle
          ctx.rotate(label.angle);

          // Draw background
          ctx.fillStyle = getBackgroundStyle(ctx, label, width, height);

          // Draw rounded rectangle
          drawRoundedRect(ctx, -width / 2, -height / 2, width, height, 30);

          // Fill rounded rectangle
          ctx.fill();

          // Draw text
          drawText(ctx, label, width, height);

          ctx.restore();
      }

      // Function to get background style for the label
      function getBackgroundStyle(ctx, label, width, height) {
          if (label.background.includes('linear-gradient')) {
              return createGradient(ctx, label.background, width, height);
          }
          return label.background;
      }

      // Function to create linear gradient
      function createGradient(ctx, gradientCSS, width, height) {
          const grad = ctx.createLinearGradient(-width / 2, -height / 2, width / 2, -height / 2);
          const colors = gradientCSS.match(/#[0-9a-fA-F]{3,6}|rgba?\([^)]+\)/g);

          if (colors && colors.length > 1) {
              const step = 1 / (colors.length - 1);
              colors.forEach((color, i) => grad.addColorStop(i * step, color));
          }

          return grad;
      }

      // Function to draw text on the label
      function drawText(ctx, label) {
          ctx.font = "16px 'Graphik Web'";
          ctx.lineHeight = "100%";
          ctx.fillStyle = "black";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label.word, 0, 0);
      }

      // GSAP ScrollTrigger to start Matter.js scene on scroll
      const trigger = ScrollTrigger.create({
          trigger: "#" + APPROACH_LABELS_CONTAINER_ID,  // The section to trigger on scroll
          start: "top center",  // Adjust trigger point as needed
          onEnter: () => {
              Render.run(render);
              Runner.run(runner, engine);
              dropRectangle(); // Start dropping labels when scrolled into view
          },
          onLeaveBack: () => {
              // Optional: Stop simulation when scrolling back up
              Runner.stop(runner); 
          },
          once: true,
      });

      signal.addEventListener("abort", () => trigger.kill(), { once: true });
      return true;
  }

  function isMobileMatterBlocked() {
      const isTouchOnlyDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

      if (isTouchOnlyDevice) {
          console.info('Matter.js skipped: touch device');
      }

      return isTouchOnlyDevice;
  }

  function shouldSkipMatter() {
      if (isMobileMatterBlocked()) {
          return true;
      }

      // 1. Слабкий пристрій за кількістю ядер
      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
          console.info('Matter.js skipped: low CPU cores (' + navigator.hardwareConcurrency + ')');
          return true;
      }

      // 2. CPU benchmark — міряємо час відомої роботи
      const start = performance.now();
      let n = 0;
      for (let i = 0; i < 300_000; i++) n += Math.sqrt(i);
      const elapsed = performance.now() - start;

      if (elapsed > 8) {
          console.info('Matter.js skipped: CPU busy (' + elapsed.toFixed(1) + 'ms)');
          return true;
      }

      return false;
  }

  function checkMatterFrameBudget() {
      return new Promise((resolve) => {
          let frames = 0;
          const times = [];
          let last = performance.now();

          function checkFrames() {
              const now = performance.now();
              times.push(now - last);
              last = now;

              if (++frames < 10) {
                  requestAnimationFrame(checkFrames);
                  return;
              }

              const avg = times.reduce((a, b) => a + b) / times.length;

              if (avg < 25) { // > ~40fps — нормально
                  resolve(true);
              } else {
                  console.info('Matter.js skipped: low FPS (' + (1000 / avg).toFixed(1) + ' fps)');
                  resolve(false);
              }
          }

          requestAnimationFrame(checkFrames);
      });
  }

  function startLabels() {
      const { labelContainer, approachSection } = getMatterElements();

      if (!labelContainer || !approachSection) {
          return;
      }

      if (shouldSkipMatter()) {
          setMatterLayoutState(false);
          return;
      }

      checkMatterFrameBudget().then((canRunMatter) => {
          if (signal.aborted) return;
          if (!canRunMatter) {
              setMatterLayoutState(false);
              return;
          }

          const startMatter = () => {
              const didInit = initDroppingLabels();

              if (!didInit) {
                  setMatterLayoutState(false);
              }
          };

          if (document.readyState === 'complete') {
              startMatter();
              return;
          }

          window.addEventListener('load', startMatter, { once: true, signal });
      });
  }
  startLabels();
}
