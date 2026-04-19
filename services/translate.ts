import { Direction, LANG_PAIR } from "@/types/translator";

const API_URL = "https://api.mymemory.translated.net/get";

export interface TranslateResponse {
  translatedText: string;
}

export async function translateText(
  text: string,
  direction: Direction
): Promise<TranslateResponse> {
  const langpair = LANG_PAIR[direction];
  const url = `${API_URL}?q=${encodeURIComponent(text)}&langpair=${langpair}`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Lỗi API: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  if (data.responseStatus === 200 && data.responseData?.translatedText) {
    return { translatedText: data.responseData.translatedText };
  }

  if (data.responseStatus === 403) {
    throw new Error("Đã vượt giới hạn API miễn phí, thử lại sau");
  }

  throw new Error(data.responseDetails || "Dịch thất bại");
}
