import "./index.css";
import { Composition, getInputProps } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { DynamicVideo, dynamicVideoSchema } from "./DynamicVideo";
import sceneData260823 from "../../outputs/260823_shorts/scene_data.json";

// Each <Composition> is an entry in the sidebar!

const DYNAMIC_VIDEO_260823_PROPS = {
  folderName: "260823_shorts",
  videoFileName: "video.mov",
  durationInFrames: 1173,
  sceneData: sceneData260823,
  disableAudio: true,
};

const DYNAMIC_VIDEO_DEFAULT_PROPS = {
  folderName: "260821_hbmshorts",
  videoFileName: "video.mov",
  durationInFrames: 874,
  sceneData: [
    {
      "scene_id": 1,
      "start": 0.0,
      "end": 1.38,
      "duration_frames": 41,
      "text_blocks": [
        {
          "text": "평당 5배나 비싼",
          "start": 0.0,
          "end": 1.38
        }
      ]
    },
    {
      "scene_id": 2,
      "start": 1.38,
      "end": 3.16,
      "duration_frames": 53,
      "text_blocks": [
        {
          "text": "반도체 아파트 HBM",
          "start": 1.38,
          "end": 3.16
        }
      ]
    },
    {
      "scene_id": 3,
      "start": 3.16,
      "end": 4.08,
      "duration_frames": 27,
      "text_blocks": [
        {
          "text": "지을 때마다",
          "start": 3.16,
          "end": 4.08
        }
      ]
    },
    {
      "scene_id": 4,
      "start": 4.08,
      "end": 5.36,
      "duration_frames": 38,
      "text_blocks": [
        {
          "text": "절반은 타버려서",
          "start": 4.08,
          "end": 5.36
        }
      ]
    },
    {
      "scene_id": 5,
      "start": 5.36,
      "end": 6.28,
      "duration_frames": 27,
      "text_blocks": [
        {
          "text": "버려집니다",
          "start": 5.36,
          "end": 6.28
        }
      ]
    },
    {
      "scene_id": 6,
      "start": 6.28,
      "end": 7.54,
      "duration_frames": 37,
      "text_blocks": [
        {
          "text": "데이터를 많이 넣으려고",
          "start": 6.28,
          "end": 7.54
        }
      ]
    },
    {
      "scene_id": 7,
      "start": 7.54,
      "end": 8.43,
      "duration_frames": 26,
      "text_blocks": [
        {
          "text": "칩을 12층까지",
          "start": 7.54,
          "end": 8.43
        }
      ]
    },
    {
      "scene_id": 8,
      "start": 8.43,
      "end": 9.44,
      "duration_frames": 30,
      "text_blocks": [
        {
          "text": "높게 쌓기만 했더니",
          "start": 8.43,
          "end": 9.44
        }
      ]
    },
    {
      "scene_id": 9,
      "start": 9.44,
      "end": 10.36,
      "duration_frames": 27,
      "text_blocks": [
        {
          "text": "중간에 낀 칩들이",
          "start": 9.44,
          "end": 10.36
        }
      ]
    },
    {
      "scene_id": 10,
      "start": 10.36,
      "end": 11.41,
      "duration_frames": 31,
      "text_blocks": [
        {
          "text": "열을 배출하지 못해",
          "start": 10.36,
          "end": 11.41
        }
      ]
    },
    {
      "scene_id": 11,
      "start": 11.41,
      "end": 12.72,
      "duration_frames": 39,
      "text_blocks": [
        {
          "text": "스스로 녹아내리거든요",
          "start": 11.41,
          "end": 12.72
        }
      ]
    },
    {
      "scene_id": 12,
      "start": 12.72,
      "end": 13.92,
      "duration_frames": 35,
      "text_blocks": [
        {
          "text": "환장할 노릇이죠",
          "start": 12.72,
          "end": 13.92
        }
      ]
    },
    {
      "scene_id": 13,
      "start": 13.92,
      "end": 14.73,
      "duration_frames": 24,
      "text_blocks": [
        {
          "text": "그래서 발상을",
          "start": 13.92,
          "end": 14.73
        }
      ]
    },
    {
      "scene_id": 14,
      "start": 14.73,
      "end": 15.4,
      "duration_frames": 20,
      "text_blocks": [
        {
          "text": "뒤집습니다",
          "start": 14.73,
          "end": 15.4
        }
      ]
    },
    {
      "scene_id": 15,
      "start": 15.4,
      "end": 16.45,
      "duration_frames": 31,
      "text_blocks": [
        {
          "text": "칩을 통째로 뚫어",
          "start": 15.4,
          "end": 16.45
        }
      ]
    },
    {
      "scene_id": 16,
      "start": 16.45,
      "end": 17.94,
      "duration_frames": 44,
      "text_blocks": [
        {
          "text": "수천 개의 미세한 구멍을",
          "start": 16.45,
          "end": 17.94
        }
      ]
    },
    {
      "scene_id": 17,
      "start": 17.94,
      "end": 18.24,
      "duration_frames": 8,
      "text_blocks": [
        {
          "text": "내고",
          "start": 17.94,
          "end": 18.24
        }
      ]
    },
    {
      "scene_id": 18,
      "start": 18.24,
      "end": 18.81,
      "duration_frames": 17,
      "text_blocks": [
        {
          "text": "그 틈새로",
          "start": 18.24,
          "end": 18.81
        }
      ]
    },
    {
      "scene_id": 19,
      "start": 18.81,
      "end": 19.53,
      "duration_frames": 21,
      "text_blocks": [
        {
          "text": "열을 식히는",
          "start": 18.81,
          "end": 19.53
        }
      ]
    },
    {
      "scene_id": 20,
      "start": 19.53,
      "end": 20.25,
      "duration_frames": 21,
      "text_blocks": [
        {
          "text": "특수 액체를",
          "start": 19.53,
          "end": 20.25
        }
      ]
    },
    {
      "scene_id": 21,
      "start": 20.25,
      "end": 21.4,
      "duration_frames": 34,
      "text_blocks": [
        {
          "text": "쫙 밀어 넣은 겁니다",
          "start": 20.25,
          "end": 21.4
        }
      ]
    },
    {
      "scene_id": 22,
      "start": 21.4,
      "end": 22.28,
      "duration_frames": 26,
      "text_blocks": [
        {
          "text": "층마다 거대한",
          "start": 21.4,
          "end": 22.28
        }
      ]
    },
    {
      "scene_id": 23,
      "start": 22.28,
      "end": 23.61,
      "duration_frames": 39,
      "text_blocks": [
        {
          "text": "열 방출 엘리베이터를",
          "start": 22.28,
          "end": 23.61
        }
      ]
    },
    {
      "scene_id": 24,
      "start": 23.61,
      "end": 24.2,
      "duration_frames": 17,
      "text_blocks": [
        {
          "text": "세운 거죠",
          "start": 23.61,
          "end": 24.2
        }
      ]
    },
    {
      "scene_id": 25,
      "start": 24.2,
      "end": 25.32,
      "duration_frames": 33,
      "text_blocks": [
        {
          "text": "불지옥이 될 뻔한",
          "start": 24.2,
          "end": 25.32
        }
      ]
    },
    {
      "scene_id": 26,
      "start": 25.32,
      "end": 26.28,
      "duration_frames": 28,
      "text_blocks": [
        {
          "text": "반도체 아파트",
          "start": 25.32,
          "end": 26.28
        }
      ]
    },
    {
      "scene_id": 27,
      "start": 26.28,
      "end": 27.11,
      "duration_frames": 24,
      "text_blocks": [
        {
          "text": "이제는 세상에서",
          "start": 26.28,
          "end": 27.11
        }
      ]
    },
    {
      "scene_id": 28,
      "start": 27.11,
      "end": 27.7,
      "duration_frames": 17,
      "text_blocks": [
        {
          "text": "가장 비싸고",
          "start": 27.11,
          "end": 27.7
        }
      ]
    },
    {
      "scene_id": 29,
      "start": 27.7,
      "end": 28.53,
      "duration_frames": 24,
      "text_blocks": [
        {
          "text": "완벽한 마천루가",
          "start": 27.7,
          "end": 28.53
        }
      ]
    },
    {
      "scene_id": 30,
      "start": 28.53,
      "end": 29.12,
      "duration_frames": 17,
      "text_blocks": [
        {
          "text": "되었습니다",
          "start": 28.53,
          "end": 29.12
        }
      ]
    }
  ]
};

export const RemotionRoot: React.FC = () => {
  const inputProps = getInputProps() as any;

  return (
    <>
      <Composition
        id="260821-hbmshorts"
        component={DynamicVideo}
        durationInFrames={Math.max(
          1,
          inputProps.durationInFrames || DYNAMIC_VIDEO_DEFAULT_PROPS.durationInFrames || 300
        )}
        fps={30}
        width={1080}
        height={1920}
        schema={dynamicVideoSchema}
        defaultProps={DYNAMIC_VIDEO_DEFAULT_PROPS}
      />

      <Composition
        id="260823-shorts"
        component={DynamicVideo}
        durationInFrames={Math.max(
          1,
          inputProps.durationInFrames || DYNAMIC_VIDEO_260823_PROPS.durationInFrames || 300
        )}
        fps={30}
        width={1080}
        height={1920}
        schema={dynamicVideoSchema}
        defaultProps={DYNAMIC_VIDEO_260823_PROPS}
      />

      <Composition
        // You can take the "id" to render a video:
        // npx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        schema={myCompSchema}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      {/* Mount any React component to make it show up in the sidebar and work on it individually! */}
      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        schema={myCompSchema2}
        defaultProps={{
          logoColor1: "#91dAE2" as const,
          logoColor2: "#86A8E7" as const,
        }}
      />
    </>
  );
};

