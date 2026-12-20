// CyreneFilm90 · 星落成涟 90 秒横屏无声审片版主合成。
// 1920×1080，30 fps，2700 帧（0–2699），无音轨。
// 叠放顺序：底图 → MemoryRipple 特效（镜头局部帧映射）→ 场景 → 角标/字幕。
//
// 关键约定：
// - 原 MemoryRipple 特效只认识 0–449 局部帧。凡使用它的镜头都先把全片帧
//   映射为镜头本地帧（frame - range[0]），禁止直接输入全片帧号。
// - review 版烧录字幕（showCaptions=true）；clean 版关闭字幕但保留
//   界面、品牌、状态标签与网址。两版共用同一场景代码。
// - 83 秒后只保留品牌与 github.com/Lichfa0405/cyrene-mind（Scene16 负责）。

import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { SkyBackdrop } from '../components/SkyBackdrop';
import { MemoryRipple } from '../effects/MemoryRipple';
import { FILM_COLORS, FILM_SEED } from './layout90';
import './fonts90';
import { SHOTS, shotAt } from './timeline90';
import { captionAt } from './captions90';
import { FilmLabels } from './labels90';
import { Scene01 } from './scenes/Scene01';
import { Scene02 } from './scenes/Scene02';
import { Scene03 } from './scenes/Scene03';
import { Scene04 } from './scenes/Scene04';
import { Scene05 } from './scenes/Scene05';
import { Scene06 } from './scenes/Scene06';
import { Scene07 } from './scenes/Scene07';
import { Scene08 } from './scenes/Scene08';
import { Scene09 } from './scenes/Scene09';
import { Scene10 } from './scenes/Scene10';
import { Scene11 } from './scenes/Scene11';
import { Scene12 } from './scenes/Scene12';
import { Scene13 } from './scenes/Scene13';
import { Scene14 } from './scenes/Scene14';
import { Scene15 } from './scenes/Scene15';
import { Scene16 } from './scenes/Scene16';

/** 使用 MemoryRipple 特效的镜头（其余镜头无星光水纹主体）。 */
const RIPPLE_SHOTS = new Set([2, 3, 7, 9, 16]);

export const CyreneFilm90: React.FC<{ showCaptions?: boolean }> = ({ showCaptions = true }) => {
  const frame = useCurrentFrame();
  const shot = shotAt(frame);
  const caption = captionAt(frame);

  // 当前镜头组件（16 镜一一对应）。
  const sceneProps = { frame, range: shot.range };
  let scene: React.ReactNode = null;
  switch (shot.id) {
    case 1: scene = <Scene01 {...sceneProps} />; break;
    case 2: scene = <Scene02 {...sceneProps} />; break;
    case 3: scene = <Scene03 {...sceneProps} />; break;
    case 4: scene = <Scene04 {...sceneProps} />; break;
    case 5: scene = <Scene05 {...sceneProps} />; break;
    case 6: scene = <Scene06 {...sceneProps} />; break;
    case 7: scene = <Scene07 {...sceneProps} />; break;
    case 8: scene = <Scene08 {...sceneProps} />; break;
    case 9: scene = <Scene09 {...sceneProps} />; break;
    case 10: scene = <Scene10 {...sceneProps} />; break;
    case 11: scene = <Scene11 {...sceneProps} />; break;
    case 12: scene = <Scene12 {...sceneProps} />; break;
    case 13: scene = <Scene13 {...sceneProps} />; break;
    case 14: scene = <Scene14 {...sceneProps} />; break;
    case 15: scene = <Scene15 {...sceneProps} />; break;
    case 16: scene = <Scene16 {...sceneProps} />; break;
    default: break;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: FILM_COLORS.night }}>
      <SkyBackdrop />
      {RIPPLE_SHOTS.has(shot.id) && (
        <AbsoluteFill>
          {/* 镜头局部帧映射：特效只认识 0–449。 */}
          <MemoryRipple frame={frame - shot.range[0]} seed={FILM_SEED} />
        </AbsoluteFill>
      )}
      {scene}
      <FilmLabels
        frame={frame}
        showCaptions={showCaptions}
        captionText={caption ? caption.text : null}
      />
    </AbsoluteFill>
  );
};

export { SHOTS };