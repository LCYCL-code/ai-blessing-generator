export interface GenerateRequest {
  target: string; // 祝福对象
  theme?: string; // 祝福主题
  style?: string; // 祝福风格
  holiday?: string; // 节日/场景
}

export interface GenerateResponse {
  content: string; // 祝福语内容
}
