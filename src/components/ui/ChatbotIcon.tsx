import { DotLottieReact } from "@lottiefiles/dotlottie-react";

interface Props {
  size?: number;
}

const ChatbotIcon = ({ size = 28 }: Props) => {
  return (
    <div className="rounded-full flex items-center justify-center shadow">
      <DotLottieReact
        src="https://lottie.host/2753428f-8008-4e73-bfb5-78d657d236f9/t247Kw1rBq.lottie"
        loop
        autoplay
        style={{ width: size, height: size }}
      />
    </div>
  );
};

export default ChatbotIcon;