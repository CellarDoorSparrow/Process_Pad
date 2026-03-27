import { toPng } from "html-to-image";

export const exportImage = async (
  element: HTMLElement,
  fileName: string,
) => {
  const dataUrl = await toPng(element, {
    backgroundColor: "#14161d",
    cacheBust: true,
    pixelRatio: 2,
  });

  const anchor = document.createElement("a");
  anchor.href = dataUrl;
  anchor.download = fileName;
  anchor.click();
};
