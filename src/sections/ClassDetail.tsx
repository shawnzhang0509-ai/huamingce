import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight, CheckCircle, Clock, Heart,
  MessageCircle, Bookmark, ThumbsUp, Plus, Lock, Sparkles
} from 'lucide-react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { classMembers, memories, crushRecords } from '../data/schools';

const classInfo = {
  id: '1',
  name: '2005 届高三 (2) 班',
  schoolName: '北京市十一学校',
  createdAt: '2024 年 3 月',
  memberCount: 32,
};

const avatarColors = [
  '#1B3A5C', '#4A9B6B', '#E8919C', '#D4A0A0', '#8B7355',
  '#6B9E7C', '#5A7A96', '#C49A6C', '#7B6B8D', '#A0B8A0',
];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

export default function ClassDetail() {
  useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('members');
  const [crushSubTab, setCrushSubTab] = useState('records');
  const [showCrushDialog, setShowCrushDialog] = useState(false);
  const [newCrushName, setNewCrushName] = useState('');
  const [newCrushRelation, setNewCrushRelation] = useState('');
  const [newCrushMessage, setNewCrushMessage] = useState('');

  const tabs = [
    { value: 'members', label: '班级成员' },
    { value: 'memories', label: '校园记忆' },
    { value: 'crush', label: '匿名暗恋' },
    { value: 'settings', label: '班级设置' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F4EE] pt-16">
      {/* Class Header */}
      <div className="bg-white border-b border-[#E5E2DC]">
        <div className="max-w-[1100px] mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[#8A8D91] mb-4">
            <Link to="/" className="hover:text-[#1B3A5C] transition-colors">首页</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="hover:text-[#1B3A5C] transition-colors cursor-pointer">{classInfo.schoolName}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1B3A5C]">{classInfo.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="font-serif-sc text-3xl md:text-[32px] font-bold text-[#1B3A5C] mb-2">
                {classInfo.name}
              </h1>
              <p className="text-[#8A8D91] text-sm">
                {classInfo.schoolName} · 创建于 {classInfo.createdAt} · {classInfo.memberCount} 位成员
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="border-[#E5E2DC] text-[#2D3142] hover:bg-[#F7F4EE]"
              >
                邀请同学
              </Button>
              <Button className="bg-[#4A9B6B] hover:bg-[#5AAF7D] text-white hover:scale-[1.02] transition-all">
                加入班级
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E5E2DC] sticky top-16 z-30">
        <div className="max-w-[1100px] mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-transparent h-12 w-full justify-start gap-0 rounded-none p-0">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#1B3A5C] data-[state=active]:bg-transparent data-[state=active]:shadow-none px-5 py-3 text-sm text-[#8A8D91] data-[state=active]:text-[#1B3A5C] data-[state=active]:font-medium"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-[1100px] mx-auto px-4 py-8">
        {/* Members Tab */}
        {activeTab === 'members' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {classMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-[250ms] text-center"
              >
                <div className="relative inline-block mb-3">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto"
                    style={{ backgroundColor: getAvatarColor(member.name) }}
                  >
                    {member.avatar}
                  </div>
                  {member.verified ? (
                    <CheckCircle className="w-5 h-5 text-[#4A9B6B] absolute -bottom-0.5 -right-0.5 bg-white rounded-full" />
                  ) : (
                    <Clock className="w-5 h-5 text-amber-500 absolute -bottom-0.5 -right-0.5 bg-white rounded-full" />
                  )}
                </div>

                <h3 className="font-medium text-[#1B3A5C] mb-0.5">{member.name}</h3>
                <p className="text-sm text-[#8A8D91] mb-2">{member.nickname}</p>

                <div className="text-xs text-[#8A8D91] space-y-1">
                  <p>{member.city}</p>
                  <p>{member.occupation}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Memories Tab */}
        {activeTab === 'memories' && (
          <div className="max-w-2xl mx-auto">
            {/* Timeline */}
            <div className="relative pl-8">
              {/* Vertical line */}
              <div className="absolute left-3 top-0 bottom-0 w-px bg-[#E5E2DC]" />

              {memories.map((memory) => (
                <div key={memory.id} className="relative mb-8">
                  {/* Dot */}
                  <div className="absolute -left-5 top-6 w-2.5 h-2.5 rounded-full bg-[#4A9B6B] ring-4 ring-[#F7F4EE]" />

                  <div className="bg-white rounded-xl p-5 shadow-card">
                    {/* Author */}
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                        style={{ backgroundColor: getAvatarColor(memory.authorName) }}
                      >
                        {memory.authorAvatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#1B3A5C]">{memory.authorName}</p>
                        <p className="text-xs text-[#8A8D91]">{memory.createdAt}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <p className="text-[15px] text-[#2D3142] leading-relaxed mb-4">
                      {memory.content}
                    </p>

                    {/* Images */}
                    {memory.images.length > 0 && (
                      <div className={`grid gap-2 mb-4 ${
                        memory.images.length === 1 ? 'grid-cols-1' :
                        memory.images.length === 2 ? 'grid-cols-2' :
                        'grid-cols-2'
                      }`}>
                        {memory.images.map((img, idx) => (
                          <img
                            key={idx}
                            src={img}
                            alt=""
                            className="w-full aspect-square object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-6 pt-3 border-t border-[#E5E2DC]">
                      <button className="flex items-center gap-1.5 text-sm text-[#8A8D91] hover:text-[#4A9B6B] transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        <span>{memory.likes}</span>
                      </button>
                      <button className="flex items-center gap-1.5 text-sm text-[#8A8D91] hover:text-[#4A9B6B] transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span>{memory.comments}</span>
                      </button>
                      <button className="flex items-center gap-1.5 text-sm text-[#8A8D91] hover:text-[#4A9B6B] transition-colors ml-auto">
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Crush Tab */}
        {activeTab === 'crush' && (
          <div className="max-w-2xl mx-auto">
            {/* Description */}
            <div className="bg-white rounded-xl p-5 shadow-card mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E8919C]/15 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-[#E8919C]" />
                </div>
                <div>
                  <h3 className="font-serif-sc text-lg font-semibold text-[#1B3A5C] mb-1">
                    匿名暗恋系统
                  </h3>
                  <p className="text-sm text-[#8A8D91] leading-relaxed">
                    匿名记录你当年喜欢过的人。如果对方也恰好记录了你，系统将双向匹配。
                    你的身份在匹配前永远不会被泄露。
                  </p>
                </div>
              </div>
            </div>

            {/* Sub Tabs */}
            <div className="flex gap-1 mb-6 bg-white rounded-lg p-1 shadow-card w-fit">
              {[
                { value: 'records', label: '我的记录' },
                { value: 'matches', label: '双向匹配' },
              ].map((sub) => (
                <button
                  key={sub.value}
                  onClick={() => setCrushSubTab(sub.value)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    crushSubTab === sub.value
                      ? 'bg-[#1B3A5C] text-white'
                      : 'text-[#8A8D91] hover:text-[#1B3A5C]'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            {crushSubTab === 'records' && (
              <div className="space-y-4">
                {crushRecords.map((record) => (
                  <div key={record.id} className="bg-white rounded-xl p-5 shadow-card">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#E8919C]/15 flex items-center justify-center">
                          <Lock className="w-4 h-4 text-[#E8919C]" />
                        </div>
                        <div>
                          <p className="font-medium text-[#1B3A5C]">{record.targetName}</p>
                          <p className="text-xs text-[#8A8D91]">{record.relation} · {record.createdAt}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        record.status === 'matched'
                          ? 'bg-[#4A9B6B]/10 text-[#4A9B6B]'
                          : 'bg-amber-50 text-amber-600'
                      }`}>
                        {record.status === 'matched' ? '已匹配' : '等待中'}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Add Record Button */}
                <Dialog open={showCrushDialog} onOpenChange={setShowCrushDialog}>
                  <DialogTrigger asChild>
                    <button className="w-full py-4 border-2 border-dashed border-[#E5E2DC] rounded-xl text-[#8A8D91] hover:border-[#E8919C] hover:text-[#E8919C] transition-all duration-200 flex items-center justify-center gap-2">
                      <Plus className="w-5 h-5" />
                      <span className="text-sm font-medium">添加记录</span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="font-serif-sc text-lg">添加暗恋记录</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div>
                        <label className="text-sm text-[#8A8D91] mb-1.5 block">对方真实姓名</label>
                        <Input
                          placeholder="输入姓名..."
                          value={newCrushName}
                          onChange={(e) => setNewCrushName(e.target.value)}
                          className="border-[#E5E2DC] focus:ring-[#E8919C]"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-[#8A8D91] mb-1.5 block">班级关系</label>
                        <Select value={newCrushRelation} onValueChange={setNewCrushRelation}>
                          <SelectTrigger className="border-[#E5E2DC]">
                            <SelectValue placeholder="选择关系..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="classmate">同班同学</SelectItem>
                            <SelectItem value="grade">同级同学</SelectItem>
                            <SelectItem value="senior">学长学姐</SelectItem>
                            <SelectItem value="junior">学弟学妹</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm text-[#8A8D91] mb-1.5 block">可选留言</label>
                        <Textarea
                          placeholder="写下你想说的话..."
                          value={newCrushMessage}
                          onChange={(e) => setNewCrushMessage(e.target.value)}
                          className="border-[#E5E2DC] focus:ring-[#E8919C] min-h-[80px]"
                        />
                      </div>
                      <Button
                        onClick={() => setShowCrushDialog(false)}
                        className="w-full bg-[#E8919C] hover:bg-[#D4808B] text-white"
                      >
                        保存记录
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}

            {crushSubTab === 'matches' && (
              <div className="bg-white rounded-xl p-8 shadow-card text-center">
                <div className="w-16 h-16 rounded-full bg-[#4A9B6B]/15 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-[#4A9B6B]" />
                </div>
                <h3 className="font-serif-sc text-xl font-semibold text-[#1B3A5C] mb-2">
                  恭喜！你们曾彼此心动
                </h3>
                <p className="text-sm text-[#8A8D91] mb-6">
                  系统检测到你们互相记录了对方。双方确认后即可解锁身份。
                </p>
                <div className="flex items-center justify-center gap-6 mb-6">
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-full bg-[#1B3A5C] flex items-center justify-center text-white font-bold mx-auto mb-2">
                      你
                    </div>
                    <p className="text-sm text-[#8A8D91]">匿名</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-5 h-5 text-[#E8919C] fill-[#E8919C]" />
                    <Heart className="w-5 h-5 text-[#E8919C] fill-[#E8919C]" />
                  </div>
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-full bg-[#E8919C] flex items-center justify-center text-white font-bold mx-auto mb-2">
                      ?
                    </div>
                    <p className="text-sm text-[#8A8D91]">待解锁</p>
                  </div>
                </div>
                <Button className="bg-[#4A9B6B] hover:bg-[#5AAF7D] text-white">
                  确认并解锁身份
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="max-w-xl mx-auto bg-white rounded-xl p-6 shadow-card">
            <h3 className="font-serif-sc text-lg font-semibold text-[#1B3A5C] mb-6">
              班级设置
            </h3>
            <div className="space-y-5">
              <div>
                <label className="text-sm text-[#8A8D91] mb-1.5 block">班级名称</label>
                <Input
                  defaultValue={classInfo.name}
                  className="border-[#E5E2DC]"
                />
              </div>
              <div>
                <label className="text-sm text-[#8A8D91] mb-1.5 block">所属学校</label>
                <Input
                  defaultValue={classInfo.schoolName}
                  disabled
                  className="border-[#E5E2DC] bg-[#F7F4EE]"
                />
              </div>
              <div>
                <label className="text-sm text-[#8A8D91] mb-1.5 block">毕业年份</label>
                <Input
                  defaultValue="2005"
                  className="border-[#E5E2DC]"
                />
              </div>
              <div>
                <label className="text-sm text-[#8A8D91] mb-1.5 block">班级简介</label>
                <Textarea
                  placeholder="写下你们班级的回忆..."
                  className="border-[#E5E2DC] min-h-[100px]"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="border-[#E5E2DC]">
                  取消
                </Button>
                <Button className="bg-[#4A9B6B] hover:bg-[#5AAF7D] text-white">
                  保存设置
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
