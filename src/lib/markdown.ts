/**
 * Detects consecutive markdown image lines and groups them into
 * a single <div class="md-carousel"> wrapper instead of a grid.
 *
 * Example input:
 *   ![A](a.png)
 *   ![B](b.png)
 *   text...
 *
 * Example output:
 *   <div class="md-carousel">
 *     <img src="a.png" alt="A" />
 *     <img src="b.png" alt="B" />
 *   </div>
 *   text...
 */

export type MarkdownImage = { alt: string; src: string };

/**
 * splitMarkdownByImageGroups
 * --------------------------
 * Walks the markdown line-by-line and finds groups of consecutive image lines.
 * Returns:
 *  - segments: text chunks that occur before/between/after image groups
 *  - groups:   array of image-arrays, one array per consecutive image group
 *
 * Invariant: segments.length === groups.length + 1
 * Example render interleave:
 *   for i in [0..groups.length]:
 *     render(segments[i])
 *     render(carousel(groups[i]))
 *   render(segments[groups.length]) // trailing text
 */
export function splitMarkdownByImageGroups(markdown: string): {
  segments: string[];
  groups: MarkdownImage[][];
} {
  const lines = markdown.split(/\r?\n/);
  const imgLine = /^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/;

  const segments: string[] = []; // text between groups (length = groups.length + 1)
  const groups: MarkdownImage[][] = []; // each group = consecutive images
  let textBuf: string[] = [];
  let currentGroup: MarkdownImage[] | null = null;

  const flushText = () => {
    // Always push a segment so the interleaving invariant holds
    segments.push(textBuf.join("\n").trim());
    textBuf = [];
  };
  const flushGroup = () => {
    if (currentGroup && currentGroup.length) groups.push(currentGroup);
    currentGroup = null;
  };

  for (const line of lines) {
    const m = line.match(imgLine);
    if (m) {
      // start/continue image group
      if (!currentGroup) flushText(); // finish text segment before the new group
      currentGroup ??= [];
      currentGroup.push({ alt: m[1], src: m[2] });
    } else {
      // non-image line ends any current group
      if (currentGroup) flushGroup();
      textBuf.push(line);
    }
  }
  // tail flush
  if (currentGroup) flushGroup();
  flushText();

  return { segments, groups };
}

// /**
//  * extractMarkdownImages
//  * ---------------------
//  * Scans the markdown and extracts any lines that are *just* an image:
//  *    ![Alt text](url)
//  * Returns both the list of images and the markdown with those image
//  * lines removed (so you can render text and images separately).
//  */
// export function extractMarkdownImages(markdown: string): {
//   images: MarkdownImage[];
//   withoutImages: string;
// } {
//   const lines = markdown.split(/\r?\n/);
//   const images: MarkdownImage[] = [];
//   const keep: string[] = [];

//   const imgLine = /^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/;

//   for (const line of lines) {
//     const m = line.match(imgLine);
//     if (m) {
//       const [, alt, src] = m;
//       images.push({ alt, src });
//     } else {
//       keep.push(line);
//     }
//   }

//   return {
//     images,
//     withoutImages: keep.join("\n").trim(),
//   };
// }
