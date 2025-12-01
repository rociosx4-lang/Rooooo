import { Vocabulary, GrammarPoint } from './types';

export const VOCABULARY_LIST: Vocabulary[] = [
  { id: 1, hanzi: "经常", pinyin: "jīngcháng", spanish: "frecuentemente / a menudo", example: "我经常去那家快餐店。" },
  { id: 2, hanzi: "一些", pinyin: "yìxiē", spanish: "algunos / un poco", example: "我买了一些苹果。" },
  { id: 3, hanzi: "快餐店", pinyin: "kuàicāndiàn", spanish: "restaurante de comida rápida", example: "这家快餐店很有名。" },
  { id: 4, hanzi: "快餐", pinyin: "kuàicān", spanish: "comida rápida", example: "你喜欢吃快餐吗？" },
  { id: 5, hanzi: "卖", pinyin: "mài", spanish: "vender", example: "这里卖什么？" },
  { id: 6, hanzi: "外卖", pinyin: "wàimài", spanish: "comida para llevar / delivery", example: "我们可以叫外卖。" },
  { id: 7, hanzi: "有名", pinyin: "yǒumíng", spanish: "famoso", example: "北京烤鸭很有名。" },
  { id: 8, hanzi: "外国", pinyin: "wàiguó", spanish: "país extranjero", example: "你是外国人吗？" },
  { id: 9, hanzi: "坐", pinyin: "zuò", spanish: "sentarse", example: "请坐。" },
  { id: 10, hanzi: "热", pinyin: "rè", spanish: "caliente / calor", example: "今天天气很热。" },
  { id: 11, hanzi: "舒服", pinyin: "shūfu", spanish: "cómodo / confortable", example: "这把椅子很舒服。" },
  { id: 12, hanzi: "服务员", pinyin: "fúwùyuán", spanish: "camarero / mesero", example: "服务员，请点菜。" },
  { id: 13, hanzi: "欢迎", pinyin: "huānyíng", spanish: "bienvenido", example: "欢迎光临！" },
  { id: 14, hanzi: "外边", pinyin: "wàibian", spanish: "fuera / exterior", example: "外边很冷。" },
  { id: 15, hanzi: "满", pinyin: "mǎn", spanish: "lleno", example: "杯子里装满了水。" },
  { id: 16, hanzi: "比萨饼", pinyin: "bǐsàbǐng", spanish: "pizza", example: "我想吃比萨饼。" },
  { id: 17, hanzi: "别的", pinyin: "biéde", spanish: "otro", example: "你还要别的吗？" },
  { id: 18, hanzi: "面条", pinyin: "miàntiáo", spanish: "fideos", example: "一碗面条。" },
  { id: 19, hanzi: "可乐", pinyin: "kělè", spanish: "cola", example: "我要一杯可乐。" },
  { id: 20, hanzi: "晚", pinyin: "wǎn", spanish: "tarde / noche", example: "现在太晚了。" },
  { id: 21, hanzi: "成", pinyin: "chéng", spanish: "convertirse en", example: "他成了一名老师。" },
  { id: 22, hanzi: "迷", pinyin: "mí", spanish: "fanático / fan", example: "我是个足球迷。" },
  { id: 23, hanzi: "那么", pinyin: "nàme", spanish: "tan / entonces", example: "那么，我们走吧。" },
  { id: 24, hanzi: "练习", pinyin: "liànxí", spanish: "practicar / ejercicio", example: "多听多练习。" },
  { id: 25, hanzi: "比赛", pinyin: "bǐsài", spanish: "partido / competencia", example: "今天的比赛很精彩。" },
  { id: 26, hanzi: "节目", pinyin: "jiémù", spanish: "programa (TV/Radio)", example: "你喜欢看什么节目？" },
  { id: 27, hanzi: "收音机", pinyin: "shōuyīnjī", spanish: "radio", example: "听收音机。" },
  { id: 28, hanzi: "主意", pinyin: "zhǔyi", spanish: "idea", example: "好主意！" }
];

export const GRAMMAR_POINTS: GrammarPoint[] = [
  {
    id: "g1",
    title: "Complemento de Resultado (V + 到)",
    structure: "Verbo + 到 + Lugar/Tiempo/Logro",
    explanation: "Indica que la acción ha alcanzado un destino, un momento o un objetivo.",
    type: "complement",
    examples: [
      { hanzi: "快餐可以送到家里。", pinyin: "Kuàicān kěyǐ sòng dào jiā lǐ.", spanish: "La comida rápida se puede enviar a casa." },
      { hanzi: "我学到了第二十课。", pinyin: "Wǒ xué dào le dì èrshí kè.", spanish: "He estudiado hasta la lección 20." }
    ]
  },
  {
    id: "g2",
    title: "Complemento de Resultado (V + 在)",
    structure: "Verbo + 在 + Lugar",
    explanation: "Indica que, como resultado de la acción, alguien o algo se encuentra en un lugar.",
    type: "complement",
    examples: [
      { hanzi: "请写在本子上。", pinyin: "Qǐng xiě zài běnzi shang.", spanish: "Por favor, escribe en el cuaderno." },
      { hanzi: "他坐在我前边。", pinyin: "Tā zuò zài wǒ qiánbian.", spanish: "Él se sienta delante de mí." }
    ]
  },
  {
    id: "g3",
    title: "Estructura 又...又...",
    structure: "又 + Adj/Verbo + 又 + Adj/Verbo",
    explanation: "Indica la coexistencia de dos cualidades o acciones.",
    type: "conjunction",
    examples: [
      { hanzi: "这儿的菜又便宜又好吃。", pinyin: "Zhèr de cài yòu piányi yòu hǎochī.", spanish: "La comida aquí es barata y deliciosa." },
      { hanzi: "他又学习又工作。", pinyin: "Tā yòu xuéxí yòu gōngzuò.", spanish: "Él estudia y trabaja." }
    ]
  },
  {
    id: "g4",
    title: "Aproximación con Números",
    structure: "Número + (Número consecutivo) + Clasificador",
    explanation: "Usar dos números consecutivos para indicar una estimación.",
    type: "approximation",
    examples: [
      { hanzi: "一两个", pinyin: "Yī liǎng gè", spanish: "Uno o dos" },
      { hanzi: "三四十人", pinyin: "Sān sìshí rén", spanish: "Treinta o cuarenta personas" }
    ]
  },
  {
    id: "g5",
    title: "Partícula 吧",
    structure: "Oración + 吧?",
    explanation: "Se usa al final de una oración para sugerir algo, pedir confirmación o suponer algo (¿verdad?).",
    type: "particle",
    examples: [
      { hanzi: "你是日本人吧？", pinyin: "Nǐ shì Rìběnrén ba?", spanish: "Eres japonés, ¿verdad?" },
      { hanzi: "我们走吧。", pinyin: "Wǒmen zǒu ba.", spanish: "Vámonos." }
    ]
  }
];