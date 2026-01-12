import './App.css'
import { TabsProvider, TabsContainer, Tab, useTabsManager } from 'react-tabs-manager';
import { useEffect, useState, useRef } from 'react';
import { PDFDocumentBuilder } from '@swesley400/report-lib';

// Tema Cyberpunk
const cyberpunkTheme = {
  container: "w-full h-full flex flex-col bg-black",
  tabBar: "flex-none flex bg-black border-b-2 border-cyan-500/50 overflow-x-auto scrollbar-thin scrollbar-thumb-cyan-500 scrollbar-track-black shadow-lg shadow-cyan-500/20",
  tab: (isActive: boolean, isDragging?: boolean) => `
    flex items-center min-w-[180px] max-w-[220px]
    px-4 py-3 border-r border-cyan-500/30 cursor-move
    transition-all duration-300 ease-in-out relative
    ${isDragging ? 'opacity-40 scale-95' : 'opacity-100 scale-100'}
    ${isActive 
      ? 'bg-cyan-950/50 text-cyan-300 shadow-lg shadow-cyan-500/30 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-1 after:bg-gradient-to-r after:from-cyan-400 after:via-pink-500 after:to-cyan-400 after:animate-pulse' 
      : 'text-cyan-500/70 hover:bg-cyan-950/30 hover:text-cyan-400'}
  `,
  tabContent: "flex-1 flex items-center overflow-hidden group px-2 gap-2",
  tabLabel: "truncate flex-1 text-sm font-bold tracking-wide uppercase",
  closeButton: `
    ml-auto p-1 rounded opacity-50 group-hover:opacity-100
    transition-all duration-200
    hover:bg-pink-500/20 hover:text-pink-400 hover:scale-110
    cursor-pointer relative z-20 flex items-center justify-center
    border border-pink-500/30 hover:border-pink-400 hover:shadow-lg hover:shadow-pink-500/50
  `,
  closeIcon: "h-3.5 w-3.5 text-cyan-400 hover:text-pink-400 transition-colors",
  contentArea: "flex-1 bg-black overflow-hidden",
  activeTabContent: "h-full overflow-auto",
  dropIndicator: "absolute top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-pink-500 to-cyan-400 transition-all duration-200 shadow-lg shadow-pink-500/50 animate-pulse"
};

export const mockReport = {
  header: {
    editorHtml:
      '<h1 class="ql-align-center">Instituto de Medicina Canedo</h1><h4 class="ql-align-center"><span style="background-color: rgb(194, 133, 255);">A 15 nos fazendo seu exame com qualidade</span></h4>',
    imageOptions: {
      url: "https://wes-videos.s3.us-east-2.amazonaws.com/n-design-de-logotipo-colorido-gradiente-inicial_343694-1755+(1).png",
      layout: "LEFT",
      width: "200",
      height: "200",
    },
    align: "center",
    justify: "center",
    textSize: 16,
    contextHtml:
      '<div class="preview-container">\n      <div class="header" style="\n      text-align: center;  /* Alinhamento geral do container */\n      display: flex;\n      flex-direction: row;\n      align-items: flex-start;\n      justify-content: left; /* Justificação do texto */\n      gap: 10px;\n    ">\n        <div style="display: flex;"><img src="https://img.freepik.com/vetores-gratis/n-design-de-logotipo-colorido-gradiente-inicial_343694-1755.jpg?t=st=1730042421~exp=1730046021~hmac=15968ae8311bc186d8f089b2f109382d8c14286dd5acd0ced8f22d76fbe7dee0&amp;w=1380" alt="Imagem" style="width: 200px; height: 200px; margin: 0 10px; display: ;"><div><h1 class="ql-align-center">Instituto de Medicina Canedo</h1><h4 class="ql-align-center"><span style="background-color: rgb(194, 133, 255);">A 15 nos fazendo seu exame com qualidade</span></h4></div></div>\n        \n      </div>\n    </div>',
    subheaderFields: {
      examTitle: "Colonoscopia",
      headerFields: [
        {
          type: "text",
          name: "Nome do Paciente",
          value: "João da Silva"
        },
        {
          type: "text",
          name: "Data de Nascimento",
          value: "1985-02-15"
        },
        {
          type: "text",
          name: "Sexo",
          value: "Masculino"
        },
        {
          type: "text",
          name: "CPF",
          value: "123.456.789-00"
        },
        {
          type: "text",
          name: "Endereço",
          value: "Rua Brasil, Q 11, L6, Casa 3"
        },
        {
          type: "text",
          name: "CEP",
          value: "75251-473"
        },
        {
          type: "text",
          name: "Telefone",
          value: "62 992295634 / 62 3515-5634"
        },
        {
          type: "text",
          name: "Médico Examinador",
          value: "Wesley Santos"
        },
        {
          type: "text",
          name: "Médico Solicitante",
          value: "Luiza Santos"
        },
        {
          type: "text",
          name: "Dispositivo",
          value: "Olympus CV 190"
        },
        {
          type: "date",
          name: "Data do Exame",
          value: new Date().toLocaleDateString()
        },
      ]
    },
  },
  body: {
    fields: [
      {
        type: "Text",
        name: "Procedimento",
        value:
          "Endoscopia digestiva alta realizada para avaliar a presença de lesões no esôfago, estômago e duodeno. Foi utilizada sedação leve e o exame durou aproximadamente 20 minutos.",
      },
      {
        type: "Label",
        name: "Biopsia",
        value: "",
      },
      {
        type: "CheckBox",
        name: "Sim",
        value: false,
      },
      {
        type: "CheckBox",
        name: "Nao",
        value: true,
      },
      {
        type: "Text",
        name: "Achados",
        value: `
          Foram observados os seguintes achados durante o exame:
          1. **Esôfago**: Presença de leve esofagite erosiva. As lesões são superficiais e limitadas à mucosa.
          2. **Estômago**: Presença de gastrite superficial com áreas de eritema. Não foram encontrados sinais de úlcera ou tumor.
          3. **Duodeno**: Observado padrão normal, sem evidências de lesões ou anormalidades.
        `,
      },
      {
        type: "Text",
        name: "Recomendações",
        value: `
          1. **Tratamento**: Iniciar tratamento com inibidores da bomba de prótons (IBPs) para reduzir a acidez gástrica.
          2. **Dieta**: Adotar uma dieta leve, evitando alimentos irritantes e bebidas alcoólicas.
          3. **Acompanhamento**: Reavaliar o paciente em 6 meses para monitorar a evolução e eficácia do tratamento.
        `,
      },
      {
        type: "Text",
        name: "Conclusão",
        value: `
          A endoscopia digestiva alta revelou alterações moderadas, com esofagite erosiva e gastrite superficial. Não foram encontradas lesões malignas ou úlceras graves. Recomenda-se acompanhamento com terapia medicamentosa para controle dos sintomas e revisão após 6 meses para reavaliação.
        `,
      },
      // {
      //   type: "Line",
      //   name: "Recomendações",
      // },
    ],
    layout: "RIGHT",
    images: [
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Imagem do Exame",
        caption: "Imagem capturada durante o exame endoscópico",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },

      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      },
      {
        url: "https://wes-videos.s3.us-east-2.amazonaws.com/estomago.jpg",
        altText: "Gráfico de Análise",
        caption: "Gráfico demonstrando a gravidade das alterações encontradas",
      }
    ],
  },
  footer: {
    "editorHtml": "<p>Rua Brazil, Q 11 L6 Casa 3 Senador Canedo</p><p>Cep: 75251473 | 62 992295634</p>",
    "imageOptions": {
        "url": "",
        "layout": "RIGHT",
        "width": 100,
        "height": 100
    },
    "align": "center",
    "justify": "center",
    "textSize": 10,
    "contextHtml": "<div class=\"preview-container\">\n      <div class=\"header\" style=\"\n      text-align: left;  /* Alinhamento geral do container */\n      display: flex;\n      flex-direction: row;\n      align-items: flex-start;\n      justify-content: left; /* Justificação do texto */\n      gap: 10px;\n    \">\n        <div style=\"display: flex; flex-direction: row-reverse;\"><img src=\"\" alt=\"Imagem\" style=\"width: 100px; height: 100px; margin: 0 10px; display: none;\"><div><p>Rua Brazil, Q 11 L6 Casa 3 Senador Canedo</p><p>Cep: 75251473 | 62 992295634</p></div></div>\n        \n      </div>\n    </div>"
  }
};

function TabsDemo() {
  const { openTab, tabs, closeTab } = useTabsManager();
  const [dynamicTabs, setDynamicTabs] = useState<any[]>([]);
  const initialized = useRef(false);

  useEffect(() => {
    // Registra as tabs iniciais apenas uma vez
    if (!initialized.current && tabs.length === 0) {
      initialized.current = true;
      openTab({ id: 'home', label: '🏠 Home', icon: '🏠' });
      openTab({ id: 'about', label: '📖 About', icon: '📖' });
      openTab({ id: 'settings', label: '⚙️ Settings', icon: '⚙️' });
    }
  }, [tabs.length, openTab]);

  const handleAddTab = () => {
    const newTabId = `tab-${Date.now()}`;
    const newTab = { 
      id: newTabId, 
      label: `📄 Tab ${tabs.length + 1}`,
      icon: '📄'
    };
    openTab(newTab);
    setDynamicTabs(prev => [...prev, newTab]);
  };

  const handleCloseDynamicTab = (tabId: string) => {
    closeTab(tabId);
    setDynamicTabs(prev => prev.filter(tab => tab.id !== tabId));
  };

  // Sincroniza dynamicTabs com tabs reais (caso alguma tab seja fechada pelo X)
  useEffect(() => {
    const tabIds = tabs.map(t => t.id);
    setDynamicTabs(prev => prev.filter(tab => tabIds.includes(tab.id)));
  }, [tabs]);

  return (
    <div className="w-screen h-screen flex flex-col bg-black">
      <div className="bg-gradient-to-r from-cyan-950 via-black to-pink-950 text-cyan-300 p-4 flex items-center justify-between border-b-2 border-cyan-500/50 shadow-lg shadow-cyan-500/20">
        <h1 className="text-3xl font-bold tracking-wider uppercase">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-500 to-cyan-400">
            React Tabs Manager
          </span>
        </h1>
        <div className="flex gap-3">
          <button
            onClick={handleAddTab}
            className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-black rounded-md text-sm font-bold uppercase tracking-wide shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-all duration-200 hover:scale-105"
          >
            + Add Tab
          </button>
          <span className="px-4 py-2 bg-pink-500/20 border border-pink-500/50 text-pink-400 rounded-md text-sm font-mono">
            {tabs.length} tabs
          </span>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <TabsContainer styles={cyberpunkTheme}>
          <Tab id="home" label="Home">
            <div className="text-cyan-300 space-y-4">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                🏠 Welcome Home
              </h2>
              <p className="text-cyan-200/80 text-lg">
                Bem-vindo ao React Tabs Manager com tema Cyberpunk! 🎮
              </p>
              <PDFDocumentBuilder
      report={mockReport}
      isPrint={false}
      onSave={(teste) => {console.log(teste)} }
    />
            </div>
          </Tab>
          <Tab id="about" label="About">
            <div className="text-cyan-300 space-y-4">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-500">
                📖 About
              </h2>
              <div className="bg-pink-950/30 border border-pink-500/30 rounded-lg p-6 space-y-3">
                <p className="text-pink-200 text-lg">React Tabs Manager</p>
                <ul className="list-none space-y-2 text-cyan-200/80">
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400">▸</span> Gerenciamento de estado com Zustand
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-pink-400">▸</span> Cache LRU automático
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400">▸</span> Drag & Drop nativo
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-pink-400">▸</span> 5 temas prontos
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-cyan-400">▸</span> TypeScript completo
                  </li>
                </ul>
              </div>
            </div>
          </Tab>
          <Tab id="settings" label="Settings">
            <div className="text-cyan-300 space-y-4">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                ⚙️ Settings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-cyan-950/30 border border-cyan-500/30 rounded-lg p-4">
                  <h3 className="text-xl font-bold text-cyan-400 mb-2">Tema Atual</h3>
                  <p className="text-cyan-200/70">Cyberpunk Theme</p>
                </div>
                <div className="bg-pink-950/30 border border-pink-500/30 rounded-lg p-4">
                  <h3 className="text-xl font-bold text-pink-400 mb-2">Cache Limit</h3>
                  <p className="text-pink-200/70">5 tabs</p>
                </div>
              </div>
            </div>
          </Tab>
          {dynamicTabs.map(tab => (
            <Tab key={tab.id} id={tab.id} label={tab.label}>
              <div className="text-cyan-300 space-y-4">
                <h2 className="text-2xl font-bold text-cyan-400">{tab.label}</h2>
                <p className="text-cyan-200/70">
                  Esta é uma tab dinâmica criada em: {new Date(parseInt(tab.id.split('-')[1])).toLocaleString()}
                </p>
                <button
                  onClick={() => handleCloseDynamicTab(tab.id)}
                  className="px-4 py-2 bg-red-500/20 border border-red-500/50 text-red-400 rounded-md hover:bg-red-500/30 transition-colors"
                >
                  Fechar esta tab
                </button>
              </div>
            </Tab>
          ))}
        </TabsContainer>
      </div>
    </div>
  );
}

function App() {
  return (
    <TabsProvider cacheLimit={5}>
      <TabsDemo />
    </TabsProvider>
  )
}

export default App
