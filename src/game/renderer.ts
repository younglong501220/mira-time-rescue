import { Player, Bullet, Enemy, Item, Block, Platform, Particle, Goal, FriendRescueInfo } from './types';

export class GameRenderer {
  // Draw Mira, the rabbit mechanic (original character)
  public static drawHero(
    ctx: CanvasRenderingContext2D,
    player: Player,
    time: number
  ) {
    // Invincibility flashing
    if (player.invincibleTimer > 0 && Math.floor(time / 70) % 2 === 0) {
      return;
    }

    ctx.save();
    ctx.translate(player.x, player.y);

    const isJet = player.hasHopter && player.hopterTimer > 0;
    if (isJet) {
      ctx.translate(0, Math.sin(time * 0.01) * 3);
    }
    if (player.facing === 'left') {
      ctx.scale(-1, 1);
    }

    const walk = (player.vx !== 0 || player.vy !== 0) ? Math.sin(player.walkFrame * 0.3) * 2 : 0;
    ctx.strokeStyle = '#1f1308';
    ctx.lineWidth = 1;

    // --- Jet pack (when active) ---
    if (isJet) {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.roundRect(-15, -2, 7, 13, [2]);
      ctx.fill();
      ctx.stroke();
      const flame = 5 + Math.abs(Math.sin(time * 0.04)) * 6;
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-14, 11, 5, flame);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-13, 11, 3, flame * 0.6);
    }

    // --- Boots ---
    ctx.fillStyle = '#7c4a1e';
    ctx.beginPath();
    ctx.roundRect(-9, 14 + walk, 8, 6, [2]);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(1, 14 - walk, 8, 6, [2]);
    ctx.fill();
    ctx.stroke();

    // --- Overalls body ---
    ctx.fillStyle = '#ea8a2a';
    ctx.beginPath();
    ctx.roundRect(-8, 1, 16, 14, [3]);
    ctx.fill();
    ctx.stroke();
    // Straps & buttons
    ctx.fillStyle = '#9a4e0f';
    ctx.fillRect(-6, 1, 2, 6);
    ctx.fillRect(4, 1, 2, 6);
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(-6, 6, 2, 2);
    ctx.fillRect(4, 6, 2, 2);
    // Tool belt with wrench
    ctx.fillStyle = '#334155';
    ctx.fillRect(-8, 10, 16, 2);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-5, 11, 2, 4);

    // --- Arm + gust cannon ---
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.roundRect(6, 4, 9, 5, [2]);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(14, 5, 2, 3);

    // --- Ears (one upright, one bent) ---
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(-3, -20, 3, 8, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, -12);
    ctx.quadraticCurveTo(4, -24, 11, -21);
    ctx.quadraticCurveTo(7, -17, 6, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.ellipse(-3, -20, 1.4, 5.5, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // --- Head ---
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(1, -6, 9, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Goggles pushed up on forehead
    ctx.fillStyle = '#b45309';
    ctx.fillRect(-8, -12, 17, 2);
    ctx.fillStyle = '#0ea5e9';
    ctx.strokeStyle = '#1f1308';
    ctx.beginPath();
    ctx.arc(0, -11.5, 2.5, 0, Math.PI * 2);
    ctx.arc(6, -11.5, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Eye, nose, whisker-free cheek
    ctx.fillStyle = '#1f1308';
    ctx.fillRect(4, -7, 2, 3);
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(9, -4, 2, 2);
    ctx.fillStyle = '#fecdd3';
    ctx.fillRect(1, -3, 3, 2);

    ctx.restore();
  }

  // Draw Air Cannon Sonic Blast Bullets
  public static drawBullets(ctx: CanvasRenderingContext2D, bullets: Bullet[], time: number) {
    bullets.forEach((b) => {
      ctx.save();
      ctx.translate(b.x, b.y);

      if (b.isEnemy) {
        // Red/Purple enemy projectile
        ctx.fillStyle = Math.floor(time / 60) % 2 === 0 ? '#ef4444' : '#f59e0b';
        ctx.beginPath();
        ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        // Gust cannon: concentric shockwave rings
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  // Draw Items (Muffin, Jet Pack, Oxygen Tank, Rescue Friends)
  public static drawItem(ctx: CanvasRenderingContext2D, item: Item, time: number) {
    ctx.save();
    const bob = Math.sin(time * 0.006 + item.bobOffset) * 3;
    ctx.translate(item.x, item.y + bob);

    if (item.type === 'muffin') {
      // Carrot muffin (heals)
      ctx.fillStyle = '#a16207';
      ctx.strokeStyle = '#1f1308';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(8, 0);
      ctx.lineTo(6, 9);
      ctx.lineTo(-6, 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d6a15a';
      ctx.beginPath();
      ctx.ellipse(0, -1, 9, 6, 0, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      // Carrot on top
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-2, -6);
      ctx.lineTo(2, -6);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(-2, -9, 1.5, 3);
      ctx.fillRect(0.5, -10, 1.5, 4);
    } else if (item.type === 'jetpack') {
      // Jet pack pickup
      ctx.fillStyle = '#64748b';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-7, -9, 14, 15, [3]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-4, -6, 8, 3);
      const flame = 3 + Math.abs(Math.sin(time * 0.02)) * 5;
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-5, 6, 3, flame);
      ctx.fillRect(2, 6, 3, flame);
    } else if (item.type === 'oxygen') {
      // Oxygen tank (O2)
      ctx.fillStyle = '#06b6d4';
      ctx.beginPath();
      ctx.roundRect(-7, -10, 14, 20, [4]);
      ctx.fill();
      ctx.strokeStyle = '#cffafe';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Valve cap
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-4, -13, 8, 3.5);

      // Label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('O₂', 0, 4);
    } else if (item.type === 'friend') {
      // Friend trapped inside underwater bubble shield / capsule
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.fill();

      // Friend Avatar Inside
      this.drawFriendAvatar(ctx, item.name || '小樹', 0, 2);

      // Floating call sign
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(item.name || '夥伴', 0, -18);
    } else if (item.type === '1up') {
      // Mini Mira head 1UP
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#1f1308';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(-3, -9, 2, 5, -0.15, 0, Math.PI * 2);
      ctx.ellipse(3, -9, 2, 5, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(-5, -5, 10, 2);
      ctx.fillStyle = '#1f1308';
      ctx.fillRect(-3, -1, 2, 2);
      ctx.fillRect(2, -1, 2, 2);
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#22c55e';
      ctx.fillText('1UP', 0, 16);
    }

    ctx.restore();
  }

  // Draw 8-bit friend avatars (original kids: 小樹, 莉莉, 阿布, 圓圓)
  public static drawFriendAvatar(ctx: CanvasRenderingContext2D, name: string, x: number, y: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#1f1308';
    ctx.lineWidth = 1;

    const face = (skin: string) => {
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1f1308';
      ctx.fillRect(-3, -1, 1.5, 2);
      ctx.fillRect(2, -1, 1.5, 2);
      ctx.fillRect(-1, 3, 3, 1);
    };

    if (name === '小樹') {
      face('#f1c27d');
      // Green cap with brim
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(0, -3, 7, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(0, -4, 10, 2);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-1, -8, 2, 2);
    } else if (name === '莉莉') {
      // Twin buns
      ctx.fillStyle = '#7c2d12';
      ctx.beginPath();
      ctx.arc(-7, -6, 3.5, 0, Math.PI * 2);
      ctx.arc(7, -6, 3.5, 0, Math.PI * 2);
      ctx.fill();
      face('#ffd7b5');
      ctx.fillStyle = '#7c2d12';
      ctx.beginPath();
      ctx.arc(0, -3, 7, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(-9, -9, 4, 2);
      ctx.fillRect(5, -9, 4, 2);
    } else if (name === '阿布') {
      face('#c68642');
      // Spiky hair + blue headband
      ctx.fillStyle = '#111827';
      for (let i = -6; i <= 4; i += 3) {
        ctx.beginPath();
        ctx.moveTo(i, -5);
        ctx.lineTo(i + 1.5, -11);
        ctx.lineTo(i + 3, -5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(-7, -5, 14, 2);
      ctx.fillRect(-9, -4, 3, 4);
    } else if (name === '圓圓') {
      face('#ffe0bd');
      // Orange beanie with pom-pom, freckles
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(0, -2, 7.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff7ed';
      ctx.fillRect(-7.5, -3, 15, 2);
      ctx.beginPath();
      ctx.arc(0, -10, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-5, 1, 1, 1);
      ctx.fillRect(-4, 2, 1, 1);
      ctx.fillRect(4, 1, 1, 1);
      ctx.fillRect(3, 2, 1, 1);
    } else {
      face('#f1c27d');
    }

    ctx.restore();
  }

  public static drawEnemy(ctx: CanvasRenderingContext2D, enemy: Enemy, time: number) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);

    if (enemy.type === 'alien') {
      // Cosmo Bug / Alien (Stage 1)
      const flash = Math.floor(time / 150) % 2 === 0;
      ctx.fillStyle = flash ? '#9333ea' : '#7e22ce';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d8b4fe';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Glowing Eyes
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-6, -4, 4, 4);
      ctx.fillRect(2, -4, 4, 4);

      // Antennae
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, -12);
      ctx.lineTo(-8, -17);
      ctx.moveTo(4, -12);
      ctx.lineTo(8, -17);
      ctx.stroke();
    } else if (enemy.type === 'crawler') {
      // Fast mechanical patrol bug
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.roundRect(-10, -7, 20, 14, [4]);
      ctx.fill();
      // Legs
      const legW = Math.sin(time * 0.02) * 3;
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-7, 7);
      ctx.lineTo(-10 + legW, 12);
      ctx.moveTo(7, 7);
      ctx.lineTo(10 - legW, 12);
      ctx.stroke();
    } else if (enemy.type === 'bat') {
      // Swooping Cave Bat (Stage 2)
      ctx.fillStyle = '#3b0764';
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();

      // Flapping wings
      const wingY = Math.sin(time * 0.015) * 8;
      ctx.fillStyle = '#7e22ce';
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(-18, wingY);
      ctx.lineTo(-9, 5);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(18, wingY);
      ctx.lineTo(9, 5);
      ctx.fill();

      // Red eyes
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-3, -2, 2, 2);
      ctx.fillRect(1, -2, 2, 2);
    } else if (enemy.type === 'golem') {
      // Heavy Stone Golem (Stage 2)
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(-13, -15, 26, 30, [4]);
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Stone cracks
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6, -10);
      ctx.lineTo(3, -2);
      ctx.lineTo(-2, 8);
      ctx.stroke();

      // Glowing menacing eye
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-4, -6, 8, 4);
    } else if (enemy.type === 'jellyfish') {
      // Deep sea electric jellyfish (Stage 3)
      ctx.fillStyle = 'rgba(236, 72, 153, 0.85)';
      ctx.beginPath();
      ctx.arc(0, -4, 12, Math.PI, 0);
      ctx.lineTo(12, 2);
      ctx.lineTo(-12, 2);
      ctx.fill();

      // Trailing tentacles
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = 1.5;
      for (let k = -8; k <= 8; k += 4) {
        const wave = Math.sin(time * 0.01 + k) * 3;
        ctx.beginPath();
        ctx.moveTo(k, 2);
        ctx.lineTo(k + wave, 14);
        ctx.stroke();
      }
    } else if (enemy.type === 'shark') {
      // Subsea robotic shark
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(16, -6);
      ctx.lineTo(16, 6);
      ctx.fill();
      // Dorsal fin
      ctx.beginPath();
      ctx.moveTo(-2, -6);
      ctx.lineTo(6, -14);
      ctx.lineTo(8, -6);
      ctx.fill();
      // Glowing red sensor
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-10, -2, 3, 3);
    } else if (enemy.type === 'boss') {
      // Abyss Dreadnought core (Stage 3 final boss)
      const flash = enemy.hp < enemy.maxHp * 0.3 && Math.floor(time / 100) % 2 === 0;

      // Outer hull armor
      ctx.fillStyle = flash ? '#dc2626' : '#1e293b';
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Armor plating facets
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fill();

      // Rotating energy cannons
      for (let a = 0; a < 4; a++) {
        const angle = (time * 0.002) + (a * Math.PI / 2);
        const cx = Math.cos(angle) * 34;
        const cy = Math.sin(angle) * 34;
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Central glowing core
      const coreHue = Math.floor(time / 80) % 2 === 0 ? '#ef4444' : '#f97316';
      ctx.fillStyle = coreHue;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Boss HP Bar above boss
      const barW = 70;
      const barH = 7;
      ctx.fillStyle = '#000000';
      ctx.fillRect(-barW / 2 - 1, -50, barW + 2, barH + 2);
      ctx.fillStyle = '#ef4444';
      const pct = Math.max(0, enemy.hp / enemy.maxHp);
      ctx.fillRect(-barW / 2, -49, barW * pct, barH);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.strokeRect(-barW / 2 - 1, -50, barW + 2, barH + 2);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`POSEIDON CORE: ${enemy.hp}/${enemy.maxHp}`, 0, -54);
    }

    ctx.restore();
  }

  // Draw goal gates
  public static drawGoal(ctx: CanvasRenderingContext2D, goal: Goal, stage: number, time: number) {
    ctx.save();
    ctx.translate(goal.x, goal.y);

    if (stage === 1) {
      // Warp Arch: stone arch with a swirling portal
      ctx.fillStyle = '#78716c';
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, goal.h);
      ctx.lineTo(0, goal.w / 2);
      ctx.arc(goal.w / 2, goal.w / 2, goal.w / 2, Math.PI, 0);
      ctx.lineTo(goal.w, goal.h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      const inset = 5;
      ctx.fillStyle = '#0e7490';
      ctx.beginPath();
      ctx.moveTo(inset, goal.h);
      ctx.lineTo(inset, goal.w / 2);
      ctx.arc(goal.w / 2, goal.w / 2, goal.w / 2 - inset, Math.PI, 0);
      ctx.lineTo(goal.w - inset, goal.h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 1.5;
      for (let r = 4; r < goal.w / 2 - inset; r += 4) {
        ctx.beginPath();
        ctx.arc(goal.w / 2, goal.h * 0.55, r, time * 0.004 + r, time * 0.004 + r + Math.PI * 1.2);
        ctx.stroke();
      }
    } else if (stage === 2) {
      // Golden sky-temple gate
      ctx.fillStyle = '#78350f';
      ctx.fillRect(0, 0, goal.w, goal.h);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, goal.w, goal.h);

      // Sun emblem / mystic portal inside
      const glow = Math.sin(time * 0.008) * 0.3 + 0.7;
      ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
      ctx.beginPath();
      ctx.arc(goal.w / 2, goal.h / 2, 12, 0, Math.PI * 2);
      ctx.fill();
    } else if (stage === 3) {
      // Dimensional Warp Exit Gate
      ctx.strokeStyle = goal.unlocked ? '#38bdf8' : '#64748b';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, goal.w, goal.h);

      if (goal.unlocked) {
        // Swirling vortex
        const grad = ctx.createRadialGradient(
          goal.w / 2, goal.h / 2, 2,
          goal.w / 2, goal.h / 2, 22
        );
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.5, '#38bdf8');
        grad.addColorStop(1, '#0284c7');
        ctx.fillStyle = grad;
        ctx.fillRect(2, 2, goal.w - 4, goal.h - 4);
      } else {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(2, 2, goal.w - 4, goal.h - 4);
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('LOCKED', goal.w / 2, goal.h / 2 + 3);
      }
    }

    // Label tag above goal
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(goal.label, goal.w / 2, -6);

    ctx.restore();
  }

  // Draw Environment Blocks (Destructible rocks, ancient bricks, corals)
  public static drawBlock(ctx: CanvasRenderingContext2D, block: Block) {
    ctx.save();
    if (block.type === 'rock') {
      // Stage 1 Pioneer Rock
      ctx.fillStyle = '#3f6212';
      ctx.fillRect(block.x, block.y, block.w, block.h);
      ctx.strokeStyle = '#1a2e05';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(block.x, block.y, block.w, block.h);

      // Texture mark
      ctx.fillStyle = '#4d7c0f';
      ctx.fillRect(block.x + 3, block.y + 3, 6, 6);
    } else if (block.type === 'ruins') {
      // Stage 2 Ancient Stone Brick
      ctx.fillStyle = '#78350f';
      ctx.fillRect(block.x, block.y, block.w, block.h);
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(block.x, block.y, block.w, block.h);

      ctx.fillStyle = '#92400e';
      ctx.fillRect(block.x + 2, block.y + 2, block.w - 4, 3);
    } else if (block.type === 'coral') {
      // Stage 3 Sea Coral Reef
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(block.x, block.y, block.w, block.h);
      ctx.strokeStyle = '#0369a1';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(block.x, block.y, block.w, block.h);
    } else {
      ctx.fillStyle = '#b45309';
      ctx.fillRect(block.x, block.y, block.w, block.h);
    }
    ctx.restore();
  }

  // Draw Stage 2 Floating Platforms
  public static drawPlatforms(ctx: CanvasRenderingContext2D, platforms: Platform[]) {
    platforms.forEach((p) => {
      ctx.save();
      // Stone platform body
      ctx.fillStyle = '#573315';
      ctx.fillRect(p.x, p.y, p.w, p.h);

      // Mossy grass surface
      ctx.fillStyle = '#65a30d';
      ctx.fillRect(p.x, p.y, p.w, 4);

      // Edge border
      ctx.strokeStyle = '#38200d';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p.x, p.y, p.w, p.h);

      // Stone lines
      ctx.strokeStyle = '#7c4a22';
      ctx.lineWidth = 1;
      for (let sx = p.x + 16; sx < p.x + p.w; sx += 18) {
        ctx.beginPath();
        ctx.moveTo(sx, p.y + 5);
        ctx.lineTo(sx, p.y + p.h - 2);
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  // Draw Particles (Dust, Bubbles, Explosions)
  public static drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]) {
    particles.forEach((pt) => {
      ctx.save();
      const alpha = pt.life / pt.maxLife;
      ctx.fillStyle = pt.color;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // Draw HUD bar
  public static drawHUD(
    ctx: CanvasRenderingContext2D,
    player: Player,
    score: number,
    stage: number,
    canvasW: number,
    friends: FriendRescueInfo[]
  ) {
    ctx.save();
    // Top Black Band
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvasW, 36);

    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 36);
    ctx.lineTo(canvasW, 36);
    ctx.stroke();

    // 1UP & SCORE
    ctx.fillStyle = '#ffffff';
    ctx.font = "bold 13px 'Press Start 2P', monospace, sans-serif";
    ctx.textAlign = 'left';
    ctx.fillText('1UP', 12, 16);
    ctx.fillStyle = '#facc15';
    ctx.fillText(String(score).padStart(6, '0'), 12, 30);

    // STAGE TITLE
    const titles = ['', 'STAGE 1 草原篇', 'STAGE 2 遺跡篇', 'STAGE 3 深海篇'];
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'center';
    ctx.fillText(titles[stage] || '', 190, 23);

    // HP HEARTS
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText('HP', 290, 23);

    for (let h = 0; h < player.maxHp; h++) {
      if (h < player.hp) {
        ctx.fillStyle = '#ef4444'; // Red
      } else {
        ctx.fillStyle = '#475569'; // Grey
      }
      ctx.fillRect(320 + h * 13, 14, 10, 11);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.strokeRect(320 + h * 13, 14, 10, 11);
    }

    // Stage 3 Oxygen Tank Bar or Stage 1 Hopter Indicator
    if (stage === 3) {
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('O₂', 400, 23);

      const o2W = 65;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(432, 13, o2W, 12);

      const o2Pct = Math.max(0, player.oxygen / 100);
      ctx.fillStyle = o2Pct < 0.25 ? '#ef4444' : '#06b6d4';
      ctx.fillRect(432, 13, o2W * o2Pct, 12);

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.strokeRect(432, 13, o2W, 12);
    } else if (player.hasHopter && player.hopterTimer > 0) {
      ctx.fillStyle = '#facc15';
      ctx.fillText('COPTER', 400, 23);
      const hopterSec = Math.ceil(player.hopterTimer / 60);
      ctx.fillText(`${hopterSec}s`, 475, 23);
    } else {
      // Show saved friends icons if in later stages
      const savedCount = friends.filter(f => f.rescued).length;
      ctx.fillStyle = '#ec4899';
      ctx.fillText(`救援:${savedCount}/4`, 400, 23);
    }

    ctx.restore();
  }
}
