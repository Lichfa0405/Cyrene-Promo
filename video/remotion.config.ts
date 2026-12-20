import { Config } from '@remotion/cli/config';

// 交付规格（planning/briefs/trae.md）：H.264、yuv420p、1080p、30fps、450 帧、无音轨。
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setCrf(18);
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
