import { Users, Image, Heart, Bot } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: '班级花名册',
    description: '创建或加入你的班级，建立完整的同学档案，找回失联的老同学。',
    color: '#4A9B6B',
  },
  {
    icon: Image,
    title: '校园记忆墙',
    description: '上传老照片、毕业照，分享校园故事和老师趣事，留住珍贵的回忆。',
    color: '#4A9B6B',
  },
  {
    icon: Heart,
    title: '匿名暗恋',
    description: '匿名记录当年的心动，如果对方也恰好喜欢你，系统将双向匹配并通知你们。',
    color: '#E8919C',
  },
  {
    icon: Bot,
    title: 'AI 校友助手',
    description: '向 AI 询问学校历史、班级故事，智能回答你的校园相关问题。',
    color: '#4A9B6B',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-white">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="font-serif-sc text-3xl md:text-[32px] font-bold text-[#1B3A5C] mb-3">
            ClassBook 能为你做什么
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center group"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-200 group-hover:scale-110"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <Icon
                    className="w-7 h-7"
                    style={{ color: feature.color }}
                  />
                </div>

                <h3 className="font-serif-sc text-xl font-semibold text-[#1B3A5C] mb-3">
                  {feature.title}
                </h3>

                <p className="text-[15px] text-[#8A8D91] leading-relaxed max-w-[260px]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
