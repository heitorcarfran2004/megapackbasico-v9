

export type Video = {
  id: string;
  url: string;
  thumbnail: string;
};

export type HQ = {
  id: string;
  title: string;
  pages: string[];
};

export type Filminho = {
  title: string;
  slug: string;
  cover: string;
  videos: Video[];
};

export type Historia = {
  title: string;
  slug: string;
  cover: string;
  hqs: HQ[];
};

export const filminhos: Filminho[] = [
  {
    title: 'Os Sacanas (Filminho)',
    slug: 'os-sacanas',
    cover: 'https://i.imgur.com/3JjuzPt.png',
    videos: [
      { id: '1', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas1.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '2', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas2.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '3', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas3.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '4', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas4.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '5', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas5.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '6', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas6.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '7', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas7.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '8', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas8.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '9', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas9.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '10', url: 'https://arquivos.sitoficial.shop/videos/previews/sacanas10.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '11', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-11.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '12', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-12.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '13', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-13.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '14', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-14.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '15', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-15.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '16', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-16.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '17', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-17.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '18', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-18.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '19', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-19.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '20', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-20.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '21', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-21.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '22', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-22.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
      { id: '23', url: 'https://arquivos.sitoficial.shop/videos/previews/Sacanas-23.mp4', thumbnail: 'https://i.imgur.com/th3x2ku.jpeg' },
    ],
  },
  {
    title: 'Os Caipiras (Filminho)',
    slug: 'os-caipiras',
    cover: 'https://i.imgur.com/VBKpWAz.png',
    videos: [
      { id: '1', url: 'https://arquivos.sitoficial.shop/videos/previews/Caipiras-1.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '2', url: 'https://arquivos.sitoficial.shop/videos/previews/Caipiras-2.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '3', url: 'https://arquivos.sitoficial.shop/videos/previews/Caipiras-3.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '4', url: 'https://arquivos.sitoficial.shop/videos/previews/Caipiras-4.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '5', url: 'https://arquivos.sitoficial.shop/videos/previews/Caipiras-5.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '6', url: 'https://arquivos.sitoficial.shop/videos/previews/Caipiras-6.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '7', url: 'https://arquivos.sitoficial.shop/videos/previews/Caipiras-7.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '8', url: 'https://arquivos.sitoficial.shop/videos/previews/Caipiras-8.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
    ],
  },
  {
    title: 'Tias, Primas e Cia (Filminho)',
    slug: 'tias-primas-cia',
    cover: 'https://i.imgur.com/BxC1DYh.png',
    videos: [
        { id: '1', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-1.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '2', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-2.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '3', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-3.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '4', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-4.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '5', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-5.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '6', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-6.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '7', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-7.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '8', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-8.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '9', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-9.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '10', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-10.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
        { id: '11', url: 'https://arquivos.sitoficial.shop/videos/previews/Tias-11.mp4', thumbnail: 'https://i.imgur.com/t8ShrEn.jpeg' },
    ],
  },
  {
    title: 'O Nerd Comedor (Filminho)',
    slug: 'o-nerd-comedor',
    cover: 'https://i.imgur.com/9cuy0hX.png',
    videos: [
      { id: '1', url: '#', thumbnail: 'https://i.imgur.com/q7Qf6VE.jpeg' }
    ],
  },
];

export const historias: Historia[] = [
  {
    title: 'Família Sacana',
    slug: 'familia-sacana',
    cover: 'https://i.imgur.com/jzwoo4G.png',
    hqs: Array.from({ length: 71 }, (_, i) => i + 1).map(hqNum => {
        const hqId = `hq${String(hqNum).padStart(2, '0')}`;
        const pageCount = getPageCount('familia-sacana', hqId);
        return {
            id: hqId,
            title: `HQ ${String(hqNum).padStart(2, '0')}`,
            pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
                const pageId = String(pageNum).padStart(2, '0');
                if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/sacanas/${hqId}-${pageId}capa.jpg`;
                return `https://arquivos.sitoficial.shop/historias/sacanas/${hqId}-${pageId}.jpg`;
            })
        }
    })
  },
  {
    title: 'Simptoons',
    slug: 'simptoons',
    cover: 'https://i.imgur.com/GFGeLs6.png',
    hqs: Array.from({ length: 49 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('simptoons', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/Simptoons/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/Simptoons/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Casa da Mãe Joana',
    slug: 'casa-da-mae-joana',
    cover: 'https://i.imgur.com/dccoTHR.png',
    hqs: Array.from({ length: 24 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('casa-da-mae-joana', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/joana/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/joana/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Tribo Jurássica',
    slug: 'tribo-jurassica',
    cover: 'https://i.imgur.com/9iY2pYR.png',
    hqs: Array.from({ length: 10 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('tribo-jurassica', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/jurassica/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/jurassica/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Os Caipiras (HQs)',
    slug: 'os-caipiras-hqs',
    cover: 'https://i.imgur.com/wsFb9aY.png',
    hqs: Array.from({ length: 20 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('os-caipiras-hqs', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/caipiras/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/caipiras/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Os Favelas',
    slug: 'os-favelas',
    cover: 'https://i.imgur.com/H3fC7yW.png',
    hqs: Array.from({ length: 9 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('os-favelas', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/favela/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/favela/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Mansão Riqueza',
    slug: 'mansao-riqueza',
    cover: 'https://i.imgur.com/y0NP1PO.png',
    hqs: Array.from({ length: 9 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('mansao-riqueza', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/riqueza/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/riqueza/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Donas de Casa Voluptuosas',
    slug: 'donas-de-casa-voluptuosas',
    cover: 'https://i.imgur.com/Hym8Nph.png',
    hqs: Array.from({ length: 5 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('donas-de-casa-voluptuosas', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/donas/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/donas/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Um casal nada convencional',
    slug: 'um-casal-nada-convencional',
    cover: 'https://i.imgur.com/1MUfJLJ.png',
    hqs: Array.from({ length: 5 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('um-casal-nada-convencional', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/casal/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/casal/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Os Velhos da Praça',
    slug: 'os-velhos-da-praca',
    cover: 'https://i.imgur.com/L8RjAWS.png',
    hqs: Array.from({ length: 6 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('os-velhos-da-praca', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/velhos/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/velhos/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Galera da Facul',
    slug: 'galera-da-facul',
    cover: 'https://i.imgur.com/YWyhDBc.png',
    hqs: Array.from({ length: 8 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('galera-da-facul', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/facul/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/facul/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Os Surubas',
    slug: 'os-surubas',
    cover: 'https://i.imgur.com/ljIAINy.png',
    hqs: Array.from({ length: 16 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('os-surubas', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/surub/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/surub/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'O Nerd Comedor',
    slug: 'o-nerd-comedor',
    cover: 'https://i.imgur.com/Q6Z8afr.png',
    hqs: Array.from({ length: 18 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('o-nerd-comedor', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.sitoficial.shop/historias/nerd/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.sitoficial.shop/historias/nerd/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
];

// Helper function to get page counts, since they are not consistent.
// This is a simplified stand-in. In a real app, this would come from a database.
function getPageCount(slug: string, hqId: string): number {
    const pageCounts: Record<string, Record<string, number>> = {
        'familia-sacana': { 'hq01': 11, 'hq02': 15, 'hq03': 9, 'hq04': 8, 'hq05': 12, 'hq06': 9, 'hq07': 12, 'hq08': 12, 'hq09': 11, 'hq10': 12, 'hq11': 13, 'hq12': 16, 'hq13': 12, 'hq14': 13, 'hq15': 11, 'hq16': 14, 'hq17': 15, 'hq18': 12, 'hq19': 12, 'hq20': 15, 'hq21': 13, 'hq22': 5, 'hq23': 14, 'hq24': 8, 'hq25': 13, 'hq26': 13, 'hq27': 12, 'hq28': 15, 'hq29': 14, 'hq30': 14, 'hq31': 11, 'hq32': 14, 'hq33': 11, 'hq34': 11, 'hq35': 13, 'hq36': 14, 'hq37': 13, 'hq38': 11, 'hq39': 13, 'hq40': 12, 'hq41': 12, 'hq42': 10, 'hq43': 13, 'hq44': 13, 'hq45': 12, 'hq46': 12, 'hq47': 15, 'hq48': 13, 'hq49': 15, 'hq50': 11, 'hq51': 13, 'hq52': 11, 'hq53': 12, 'hq54': 12, 'hq55': 11, 'hq56': 11, 'hq57': 10, 'hq58': 11, 'hq59': 10, 'hq60': 7, 'hq61': 11, 'hq62': 11, 'hq63': 14, 'hq64': 12, 'hq65': 13, 'hq66': 13, 'hq67': 13, 'hq68': 13, 'hq69': 14, 'hq70': 12, 'hq71': 13 },
        'simptoons': { 'hq01': 12, 'hq02': 15, 'hq03': 16, 'hq04': 12, 'hq05': 12, 'hq06': 11, 'hq07': 28, 'hq08': 14, 'hq09': 16, 'hq10': 14, 'hq11': 11, 'hq12': 11, 'hq13': 10, 'hq14': 11, 'hq15': 12, 'hq16': 13, 'hq17': 14, 'hq18': 15, 'hq19': 19, 'hq20': 13, 'hq21': 12, 'hq22': 13, 'hq23': 15, 'hq24': 15, 'hq25': 13, 'hq26': 13, 'hq27': 15, 'hq28': 14, 'hq29': 15, 'hq30': 12, 'hq31': 15, 'hq32': 14, 'hq33': 15, 'hq34': 13, 'hq35': 15, 'hq36': 15, 'hq37': 18, 'hq38': 13, 'hq39': 16, 'hq40': 16, 'hq41': 15, 'hq42': 12, 'hq43': 12, 'hq44': 14, 'hq45': 19, 'hq46': 14, 'hq47': 12, 'hq48': 11, 'hq49': 12 },
        'casa-da-mae-joana': { 'hq01': 19, 'hq02': 13, 'hq03': 13, 'hq04': 13, 'hq05': 13, 'hq06': 13, 'hq07': 13, 'hq08': 13, 'hq09': 13, 'hq10': 15, 'hq11': 22, 'hq12': 17, 'hq13': 16, 'hq14': 14, 'hq15': 15, 'hq16': 14, 'hq17': 14, 'hq18': 14, 'hq19': 15, 'hq20': 16, 'hq21': 15, 'hq22': 15, 'hq23': 12, 'hq24': 13 },
        'tribo-jurassica': { 'hq01': 11, 'hq02': 12, 'hq03': 10, 'hq04': 10, 'hq05': 9, 'hq06': 11, 'hq07': 9, 'hq08': 11, 'hq09': 10, 'hq10': 13 },
        'os-caipiras-hqs': { 'hq01': 12, 'hq02': 12, 'hq03': 14, 'hq04': 12, 'hq05': 10, 'hq06': 10, 'hq07': 11, 'hq08': 11, 'hq09': 12, 'hq10': 10, 'hq11': 9, 'hq12': 11, 'hq13': 10, 'hq14': 10, 'hq15': 10, 'hq16': 10, 'hq17': 10, 'hq18': 10, 'hq19': 10, 'hq20': 10 },
        'os-favelas': { 'hq01': 12, 'hq02': 12, 'hq03': 10, 'hq04': 12, 'hq05': 11, 'hq06': 10, 'hq07': 10, 'hq08': 10, 'hq09': 10 },
        'mansao-riqueza': { 'hq01': 14, 'hq02': 15, 'hq03': 11, 'hq04': 11, 'hq05': 11, 'hq06': 13, 'hq07': 11, 'hq08': 11, 'hq09': 11 },
        'donas-de-casa-voluptuosas': { 'hq01': 15, 'hq02': 15, 'hq03': 15, 'hq04': 15, 'hq05': 15 },
        'um-casal-nada-convencional': { 'hq01': 13, 'hq02': 13, 'hq03': 14, 'hq04': 14, 'hq05': 13 },
        'os-velhos-da-praca': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 11, 'hq05': 11, 'hq06': 11 },
        'galera-da-facul': { 'hq01': 13, 'hq02': 12, 'hq03': 13, 'hq04': 12, 'hq05': 12, 'hq06': 12, 'hq07': 12, 'hq08': 12 },
        'os-surubas': { 'hq01': 16, 'hq02': 18, 'hq03': 22, 'hq04': 17, 'hq05': 16, 'hq06': 16, 'hq07': 15, 'hq08': 16, 'hq09': 16, 'hq10': 16, 'hq11': 16, 'hq12': 16, 'hq13': 16, 'hq14': 16, 'hq15': 16, 'hq16': 16 },
        'o-nerd-comedor': { 'hq01': 16, 'hq02': 17, 'hq03': 16, 'hq04': 17, 'hq05': 18, 'hq06': 18, 'hq07': 18, 'hq08': 18, 'hq09': 17, 'hq10': 17, 'hq11': 17, 'hq12': 17, 'hq13': 17, 'hq14': 17, 'hq15': 17, 'hq16': 17, 'hq17': 17, 'hq18': 17 },
    };
    return pageCounts[slug]?.[hqId] || 1;
}

    
    

    



    
