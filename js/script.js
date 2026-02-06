document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const promptInput = document.getElementById('prompt-input');
    const sendBtn = document.getElementById('send-btn');
    const uploadBtn = document.getElementById('upload-btn');
    const imageUploadInput = document.getElementById('image-upload');
    const imagePreviewContainer = document.getElementById('image-preview-container');
    const chatContainer = document.getElementById('chat-history-container');
    const viewCodeBtn = document.getElementById('view-code-btn');
    const closeCodeBtn = document.getElementById('close-code-btn');
    const codeOverlay = document.getElementById('code-overlay');
    const generatedCodeElement = document.getElementById('generated-code');
    const copyCodeBtn = document.getElementById('copy-code-btn');
    const newChatBtn = document.getElementById('new-chat-button');

    // Template Elements
    const templatesBtn = document.getElementById('templates-btn');
    const templatesModal = document.getElementById('templates-modal');
    const closeTemplatesBtn = document.getElementById('close-templates-btn');
    const templatesList = document.getElementById('templates-list');

    // State
    let uploadedImages = [];
    let isGenerating = false;
    let editor; // GrapesJS Editor Instance

    // --- GrapesJS Initialization ---
    function initEditor() {
        // Check for plugin availability
        const pluginName = 'gjs-preset-webpage';
        const pluginsList = [];

        console.log('Available GrapesJS Plugins:', grapesjs.plugins.getAll());

        // Only add the plugin if it's actually registered
        if (grapesjs.plugins.get(pluginName)) {
            pluginsList.push(pluginName);
            console.log(`Plugin '${pluginName}' found and loaded.`);
        } else {
            console.warn(`Plugin '${pluginName}' NOT found. Loading editor without it.`);
        }

        editor = grapesjs.init({
            container: '#gjs',
            height: '100%',
            fromElement: true,
            storageManager: { type: 'none' }, // Don't store in local storage automatically
            plugins: pluginsList,
            pluginsOpts: {
                [pluginName]: {
                    // Options for the preset
                    modalImportTitle: 'Import',
                    modalImportLabel: '<div style="margin-bottom: 10px; font-size: 13px;">Paste here your HTML/CSS and click Import</div>',
                    modalImportContent: '',
                }
            },
            canvas: {
                styles: [
                    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css'
                ]
            }
        });

        // Optional: Add custom blocks or style the editor further here

        // Fix for dark mode aesthetics in GrapesJS (simple overrides)
        const panel = editor.Panels;
        // You can add buttons or modify panels here if needed
    }

    // Initialize immediately
    initEditor();

    // --- Chat Functions ---

    function appendMessage(role, text) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chat-message', role === 'user' ? 'user-message' : 'ai-message');
        messageDiv.innerHTML = text.replace(/\n/g, '<br>');
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function appendLoadingMessage() {
        const loadingDiv = document.createElement('div');
        loadingDiv.classList.add('chat-message', 'ai-message', 'loading-msg');
        loadingDiv.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Criando...';
        chatContainer.appendChild(loadingDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        return loadingDiv;
    }

    // Image Upload
    if (uploadBtn && imageUploadInput) {
        uploadBtn.addEventListener('click', () => imageUploadInput.click());
        imageUploadInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            files.forEach(file => {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const base64 = event.target.result;
                        uploadedImages.push({
                            filename: file.name,
                            url: base64,
                            base64: base64.split(',')[1]
                        });
                        renderImagePreview();
                    };
                    reader.readAsDataURL(file);
                }
            });
            imageUploadInput.value = '';
        });
    }

    function renderImagePreview() {
        if (!imagePreviewContainer) return;
        imagePreviewContainer.innerHTML = '';
        uploadedImages.forEach((img, index) => {
            const thumb = document.createElement('img');
            thumb.src = img.url;
            thumb.classList.add('preview-thumb');
            thumb.title = img.filename;
            thumb.onclick = () => {
                uploadedImages.splice(index, 1);
                renderImagePreview();
            };
            imagePreviewContainer.appendChild(thumb);
        });
    }

    // Send Logic
    async function handleSend() {
        const text = promptInput.value.trim();
        if ((!text && uploadedImages.length === 0) || isGenerating) return;

        promptInput.value = '';
        promptInput.style.height = 'auto';
        isGenerating = true;
        sendBtn.disabled = true;

        const displayedText = text || "Enviei imagens para referência.";
        appendMessage('user', displayedText);

        const loadingMsg = appendLoadingMessage();

        try {
            const currentHtml = editor.getHtml();
            const currentCss = editor.getCss();

            // Clean Placeholders
            let cleanHtml = currentHtml.replace(/src="[^"]+" data-img-placeholder="([^"]+)"/g, 'src="$1"');
            cleanHtml = cleanHtml.replace(/data:image\/[^;]+;base64,[a-zA-Z0-9+/=]{50,}/g, '[[BASE64_IMAGE_HIDDEN]]');

            const fullCurrentCode = `<style>${currentCss}</style>\n${cleanHtml}`;

            const payload = {
                userPrompt: text,
                images: uploadedImages.map((img, index) => ({
                    filename: img.filename,
                    placeholder: `[[IMG_${index}]]`
                })),
                existingCode: fullCurrentCode.length > 50 ? fullCurrentCode : ''
            };

            const response = await fetch('http://localhost:3000/generate-landing-page', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.error || 'Erro no servidor');
            }

            const data = await response.json();
            let newCode = data.code;

            // Swap Placeholders
            uploadedImages.forEach((img, index) => {
                const placeholder = `[[IMG_${index}]]`;
                const srcRegex = new RegExp(`src=["']${optionsEscape(placeholder)}["']`, 'g');
                newCode = newCode.replace(srcRegex, `src="${img.url}" data-img-placeholder="${placeholder}"`);
                newCode = newCode.split(placeholder).join(img.url);
            });

            editor.setComponents(newCode);

            uploadedImages = [];
            renderImagePreview();

            appendMessage('ai', 'Atualizei o editor! ✨');
            loadingMsg.remove();

        } catch (error) {
            console.error(error);
            loadingMsg.innerHTML = '<span style="color: #ff5722">Erro: ' + error.message + '</span>';
            loadingMsg.classList.remove('loading-msg');
        } finally {
            isGenerating = false;
            sendBtn.disabled = false;
        }
    }

    // --- 5. Event Listeners ---

    if (sendBtn) sendBtn.addEventListener('click', handleSend);

    if (promptInput) {
        promptInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
            }
        });
        promptInput.addEventListener('input', function () {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    }

    if (templatesBtn) templatesBtn.addEventListener('click', openTemplatesModal);
    if (closeTemplatesBtn) closeTemplatesBtn.addEventListener('click', () => templatesModal.classList.add('hidden'));

    if (newChatBtn) {
        newChatBtn.addEventListener('click', () => {
            if (confirm('Limpar tudo?')) {
                editor.setComponents('');
                editor.setStyle('');
                chatContainer.innerHTML = '';
            }
        });
    }

    // View Code Tabs
    const codeTabs = document.querySelectorAll('.code-tab');
    const codeBlocks = {
        html: document.getElementById('code-html'),
        css: document.getElementById('code-css'),
        js: document.getElementById('code-js')
    };

    codeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            codeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            Object.values(codeBlocks).forEach(block => block.classList.remove('active'));
            const type = tab.dataset.tab;
            if (codeBlocks[type]) codeBlocks[type].classList.add('active');
        });
    });

    if (viewCodeBtn) {
        viewCodeBtn.addEventListener('click', () => {
            const html = editor.getHtml();
            const css = editor.getCss();
            const js = editor.getJs();

            if (codeBlocks.html && codeBlocks.html.querySelector('code')) codeBlocks.html.querySelector('code').textContent = html;
            if (codeBlocks.css && codeBlocks.css.querySelector('code')) codeBlocks.css.querySelector('code').textContent = css;
            if (codeBlocks.js && codeBlocks.js.querySelector('code')) codeBlocks.js.querySelector('code').textContent = js;

            if (window.Prism) {
                if (codeBlocks.html) Prism.highlightElement(codeBlocks.html.querySelector('code'));
                if (codeBlocks.css) Prism.highlightElement(codeBlocks.css.querySelector('code'));
                if (codeBlocks.js) Prism.highlightElement(codeBlocks.js.querySelector('code'));
            }
            codeOverlay.classList.remove('hidden');
        });
    }

    if (closeCodeBtn) closeCodeBtn.addEventListener('click', () => codeOverlay.classList.add('hidden'));

    // --- Template Modal Logic ---
    function openTemplatesModal() {
        if (!templatesModal) return;
        templatesList.innerHTML = '';

        // Check if TEMPLATES global is available
        const currentTemplates = (typeof TEMPLATES !== 'undefined') ? TEMPLATES : [];

        if (currentTemplates.length === 0) {
            templatesList.innerHTML = '<p style="color: #888; text-align: center; grid-column: 1/-1;">Nenhum template carregado.</p>';
        } else {
            currentTemplates.forEach(tmpl => {
                const card = document.createElement('div');
                card.classList.add('template-card');
                card.innerHTML = `
                    <div class="template-icon"><i class="fas ${tmpl.thumbnail || 'fa-file-code'}"></i></div>
                    <div class="template-name">${tmpl.name}</div>
                `;
                card.onclick = () => loadTemplate(tmpl);
                templatesList.appendChild(card);
            });
        }
        templatesModal.classList.remove('hidden');
    }

    function loadTemplate(template) {
        if (confirm(`Carregar o modelo "${template.name}"? Isso substituirá o conteúdo atual.`)) {
            editor.setComponents(template.code);
            templatesModal.classList.add('hidden');
            appendMessage('ai', `Carreguei o modelo <b>${template.name}</b>. Pode editar à vontade!`);
        }
    }

    if (closeTemplatesBtn) {
        closeTemplatesBtn.addEventListener('click', () => {
            templatesModal.classList.add('hidden');
        });
    }

    // Auto-open templates on load logic (optional, keeping simplified)

});

// Global Helper
function optionsEscape(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
