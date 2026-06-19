export interface School {
  id: string;
  name: string;
  province: string;
  city: string;
  district: string;
  foundedYear: number;
  logo: string;
  classCount: number;
  alumniCount: number;
}

export const schools: School[] = [
  { id: '1', name: '北京市十一学校', province: '北京市', city: '北京市', district: '海淀区', foundedYear: 1952, logo: '十一', classCount: 56, alumniCount: 3240 },
  { id: '2', name: '上海中学', province: '上海市', city: '上海市', district: '徐汇区', foundedYear: 1865, logo: '上中', classCount: 42, alumniCount: 2850 },
  { id: '3', name: '深圳中学', province: '广东省', city: '深圳市', district: '福田区', foundedYear: 1947, logo: '深中', classCount: 38, alumniCount: 2100 },
  { id: '4', name: '成都七中', province: '四川省', city: '成都市', district: '武侯区', foundedYear: 1905, logo: '七中', classCount: 48, alumniCount: 3600 },
  { id: '5', name: '南京外国语学校', province: '江苏省', city: '南京市', district: '玄武区', foundedYear: 1963, logo: '南外', classCount: 32, alumniCount: 1890 },
  { id: '6', name: '浙江大学附属中学', province: '浙江省', city: '杭州市', district: '西湖区', foundedYear: 1947, logo: '浙附', classCount: 35, alumniCount: 2150 },
  { id: '7', name: '武汉外国语学校', province: '湖北省', city: '武汉市', district: '江汉区', foundedYear: 1964, logo: '武外', classCount: 28, alumniCount: 1680 },
  { id: '8', name: '西安市高新第一中学', province: '陕西省', city: '西安市', district: '雁塔区', foundedYear: 1995, logo: '高新', classCount: 45, alumniCount: 2780 },
];

export interface Class {
  id: string;
  schoolId: string;
  schoolName: string;
  name: string;
  year: number;
  memberCount: number;
  verifiedCount: number;
  adminName: string;
  createdAt: string;
  recentActivity: string;
}

export const recentClasses: Class[] = [
  { id: '1', schoolId: '1', schoolName: '北京市十一学校', name: '2005 届高三 (2) 班', year: 2005, memberCount: 32, verifiedCount: 28, adminName: '张小明', createdAt: '2024-03-15', recentActivity: '3 小时前有新成员加入' },
  { id: '2', schoolId: '1', schoolName: '北京市十一学校', name: '2006 届初三 (5) 班', year: 2006, memberCount: 18, verifiedCount: 15, adminName: '李小红', createdAt: '2024-05-20', recentActivity: '1 小时前发布了新照片' },
  { id: '3', schoolId: '2', schoolName: '上海中学', name: '2004 届高三 (1) 班', year: 2004, memberCount: 45, verifiedCount: 42, adminName: '王大力', createdAt: '2024-01-10', recentActivity: '30 分钟前有新成员加入' },
  { id: '4', schoolId: '3', schoolName: '深圳中学', name: '2007 届高二 (3) 班', year: 2007, memberCount: 25, verifiedCount: 20, adminName: '陈小雨', createdAt: '2024-06-01', recentActivity: '2 小时前发布了新故事' },
  { id: '5', schoolId: '5', schoolName: '南京外国语学校', name: '2003 届高三 (4) 班', year: 2003, memberCount: 38, verifiedCount: 35, adminName: '刘思远', createdAt: '2024-02-28', recentActivity: '5 小时前有新成员加入' },
  { id: '6', schoolId: '7', schoolName: '武汉外国语学校', name: '2008 届初三 (2) 班', year: 2008, memberCount: 22, verifiedCount: 19, adminName: '赵文静', createdAt: '2024-04-15', recentActivity: '1 天前发布了新照片' },
];

export interface ClassMember {
  id: string;
  name: string;
  nickname: string;
  avatar: string;
  city: string;
  occupation: string;
  verified: boolean;
  gradYear: number;
}

export const classMembers: ClassMember[] = [
  { id: '1', name: '张小明', nickname: '小明', avatar: '张', city: '北京市', occupation: '软件工程师', verified: true, gradYear: 2005 },
  { id: '2', name: '李小红', nickname: '小红', avatar: '李', city: '上海市', occupation: '产品经理', verified: true, gradYear: 2005 },
  { id: '3', name: '王大力', nickname: '大力', avatar: '王', city: '深圳市', occupation: '设计师', verified: true, gradYear: 2005 },
  { id: '4', name: '陈小雨', nickname: '小雨', avatar: '陈', city: '杭州市', occupation: '教师', verified: true, gradYear: 2005 },
  { id: '5', name: '刘思远', nickname: '思远', avatar: '刘', city: '成都市', occupation: '医生', verified: false, gradYear: 2005 },
  { id: '6', name: '赵文静', nickname: '文静', avatar: '赵', city: '武汉市', occupation: '律师', verified: true, gradYear: 2005 },
  { id: '7', name: '孙志强', nickname: '志强', avatar: '孙', city: '西安市', occupation: '金融分析师', verified: true, gradYear: 2005 },
  { id: '8', name: '周丽华', nickname: '丽华', avatar: '周', city: '南京市', occupation: '记者', verified: false, gradYear: 2005 },
];

export interface Memory {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  images: string[];
  createdAt: string;
  likes: number;
  comments: number;
}

export const memories: Memory[] = [
  {
    id: '1',
    authorId: '1',
    authorName: '张小明',
    authorAvatar: '张',
    content: '找到了当年运动会我们班接力赛拿第一的照片！大家还记得那时候班长摔倒了还坚持跑完的样子吗？',
    images: ['/images/campus-scene.jpg', '/images/graduation-photo.jpg'],
    createdAt: '2025-06-15',
    likes: 24,
    comments: 8,
  },
  {
    id: '2',
    authorId: '2',
    authorName: '李小红',
    authorAvatar: '李',
    content: '翻到了老班当年写给我们的毕业寄语，看哭了……',
    images: ['/images/yearbook-memory.jpg'],
    createdAt: '2025-06-12',
    likes: 45,
    comments: 12,
  },
  {
    id: '3',
    authorId: '3',
    authorName: '王大力',
    authorAvatar: '王',
    content: '高三那年的教室，靠窗的位置，阳光洒进来的样子，我这辈子都忘不了。',
    images: ['/images/memory-window.jpg'],
    createdAt: '2025-06-10',
    likes: 38,
    comments: 6,
  },
];

export interface CrushRecord {
  id: string;
  targetName: string;
  relation: string;
  message: string;
  createdAt: string;
  status: 'waiting' | 'matched';
}

export const crushRecords: CrushRecord[] = [
  { id: '1', targetName: '***', relation: '同班同学', message: '从高一开始就一直关注你', createdAt: '2025-06-01', status: 'waiting' },
  { id: '2', targetName: '***', relation: '同级同学', message: '每次在走廊遇见你都会心动', createdAt: '2025-05-28', status: 'matched' },
];

export const provinceCityData: Record<string, string[]> = {
  '北京市': ['北京市'],
  '上海市': ['上海市'],
  '广东省': ['广州市', '深圳市', '珠海市', '佛山市'],
  '江苏省': ['南京市', '苏州市', '无锡市'],
  '浙江省': ['杭州市', '宁波市', '温州市'],
  '四川省': ['成都市', '绵阳市', '德阳市'],
  '湖北省': ['武汉市', '宜昌市', '襄阳市'],
  '陕西省': ['西安市', '咸阳市', '宝鸡市'],
};
