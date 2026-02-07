import { GenerateRequest, GenerateResponse } from "./types";
import { useAppStore } from "@/store";

export const generateBlessing = async (params: GenerateRequest): Promise<GenerateResponse> => {
  const { apiKey, apiUrl, model, useMock } = useAppStore.getState();

  // 如果启用 Mock 模式，或者没有配置 API Key，则使用 Mock 数据
  if (useMock || !apiKey) {
    console.log(`Using Mock API for target: ${params.target}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        const themeContent = params.theme ? `\n(包含了主题：${params.theme})` : '';
        const styleContent = params.style ? `\n(指定风格：${params.style})` : '';
        const holidayContent = params.holiday ? `\n(节日场景：${params.holiday})` : '\n(默认节日：新年)';
        
        resolve({
          content: `亲爱的${params.target}，${holidayContent}快乐！祝您身体健康，万事如意，笑口常开，好运连连！${themeContent}${styleContent}\n(这是测试阶段的固定祝福语，请在设置中配置 API Key 以启用 AI 生成)`
        });
      }, 2000);
    });
  }

  // 真实 API 调用
  try {
    const holiday = params.holiday || "新年";
    let userContent = `请为我的"${params.target}"写一段${holiday}祝福。`;
    
    if (params.theme) {
      userContent += `特别结合以下主题或背景：${params.theme}。`;
    }
    
    if (params.style) {
      userContent += `语言风格请采用：${params.style}。`;
    }

    const response = await fetch(`${apiUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: "system",
            content: `你是一个精通中国传统文化和现代社交礼仪的${holiday}祝福语生成专家。请根据用户提供的对象，生成一段温馨、得体且富有文采的${holiday}祝福语。字数控制在50-100字之间，风格要喜庆且真诚。`
          },
          {
            role: "user",
            content: userContent
          }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "AI 未返回有效内容，请重试。";

    return { content };
  } catch (error) {
    console.error("API Call Failed:", error);
    throw error;
  }
};
