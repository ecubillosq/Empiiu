import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
    BarChart2, Compass, Target, Clock, ShieldCheck, ArrowRight, User, 
    Briefcase, Lock, Play, GitBranch, FileText, Mic, Info, Check, Mail, 
    ArrowLeft, CheckCircle, Square, RotateCcw, Cloud, Globe, LockKeyhole, X, Save
} from 'lucide-react';

// --- CONFIGURACIÓN BASE ---
const MAX_WORDS = 250;
const MIN_WORDS = 5;
const MAX_AUDIO_TIME = 120; // 2 minutos en segundos

const SECTORS = [
    "Ganadería", "Agricultura", "Industria textil", "Alimentos y bebidas", 
    "Arte y artesanías", "Accesorios y diseño", "Electrodomésticos", "Juguetería", 
    "Hoteles y servicios turísticos", "Restaurantes y cafés", "Transporte", 
    "Entretenimiento", "Medios de comunicación", "Marketing y publicidad", 
    "Consultoría", "Tecnología", "Educación", "Diseño", "Servicios de bienestar"
];

const SECTIONS_ORDER = ['marketing', 'finance', 'legal', 'sales', 'customer_service'];
const SECTION_NAMES = {
    marketing: 'Marketing',
    finance: 'Finanzas',
    legal: 'Legal',
    sales: 'Ventas',
    customer_service: 'Serv. al Cliente'
};

const questionsSchema = [
    { id: 'm1', section: 'marketing', text: '¿Tu emprendimiento tiene un logo y una identidad visual definida (colores, tipografía, estilo)?' },
    { id: 'm2', section: 'marketing', text: '¿Tienes una estrategia clara para comunicar tu propuesta de valor en redes o medios digitales?' },
    { id: 'm3', section: 'marketing', text: '¿Tienes un plan o calendario de contenidos?' },
    { id: 'm4', section: 'marketing', text: '¿Sabes qué tipo de contenido conecta mejor con tu audiencia?' },
    { id: 'm6', section: 'marketing', text: '¿Tienes página web o landing page operativas?' },
    { id: 'm7', section: 'marketing', text: '¿Usas herramientas para medir tus resultados (alcance, clics, conversiones)?' },
    { id: 'm8', section: 'marketing', text: '¿Tienes definida una propuesta de valor clara que te diferencie?' },
    { id: 'm9', section: 'marketing', text: '¿Has hecho colaboraciones o alianzas para ampliar tu alcance orgánico?' },
    { id: 'm10', section: 'marketing', text: '¿Tienes un presupuesto mensual asignado exclusivamente para marketing?' },
    { id: 'm5_root', section: 'marketing', text: '¿Has invertido en publicidad digital paga (Meta Ads, Google Ads, TikTok Ads)?', isBranchRoot: true },
    { id: 'm_adv1', section: 'marketing', dependsOn: { q: 'm5_root', val: 'SÍ' }, text: '¿Mides el Retorno de Inversión (ROAS) de tus campañas publicitarias y cuál es tu principal canal de pauta?' },
    { id: 'm_adv2', section: 'marketing', dependsOn: { q: 'm5_root', val: 'SÍ' }, text: '¿Gestionas la publicidad internamente (in-house) o tienes una agencia/freelancer? Describe tu experiencia.' },
    { id: 'm_bas1', section: 'marketing', dependsOn: { q: 'm5_root', val: 'NO' }, text: '¿Por qué aún no has invertido en publicidad paga? (Falta de presupuesto, conocimiento, no lo crees necesario).' },
    { id: 'm_bas2', section: 'marketing', dependsOn: { q: 'm5_root', val: 'NO' }, text: 'Al no tener pauta, ¿cuál es tu principal estrategia orgánica para conseguir nuevos clientes?' },

    { id: 'f1', section: 'finance', text: '¿Cuentas con un presupuesto mensual o anual definido para tu operación?' },
    { id: 'f2', section: 'finance', text: '¿Tienes deudas o compromisos financieros vigentes relacionados exclusivamente al negocio?' },
    { id: 'f3', section: 'finance', text: '¿Usas alguna herramienta digital (software, Excel avanzado) para tu control general?' },
    { id: 'f4', section: 'finance', text: '¿Tienes completamente separado tu dinero personal del dinero del negocio (cuentas distintas)?' },
    { id: 'f5', section: 'finance', text: '¿Tienes una política o estrategia clara para reinvertir las utilidades en el negocio?' },
    { id: 'f_root', section: 'finance', text: '¿Llevas un registro mensual estricto de todos tus ingresos, gastos y costos operativos?', isBranchRoot: true },
    { id: 'f_adv1', section: 'finance', dependsOn: { q: 'f_root', val: 'SÍ' }, text: '¿Tienes definido exactamente cuánto te cuesta producir o vender cada unidad de tu producto/servicio?' },
    { id: 'f_adv2', section: 'finance', dependsOn: { q: 'f_root', val: 'SÍ' }, text: '¿Sabes cuántas unidades/servicios debes vender al mes para llegar a tu punto de equilibrio?' },
    { id: 'f_adv3', section: 'finance', dependsOn: { q: 'f_root', val: 'SÍ' }, text: '¿Realizas proyecciones de flujo de caja a futuro (ej. 3 o 6 meses)?' },
    { id: 'f_adv4', section: 'finance', dependsOn: { q: 'f_root', val: 'SÍ' }, text: '¿Sabes cuál es el margen de rentabilidad neto de tu negocio en la actualidad?' },
    { id: 'f_adv5', section: 'finance', dependsOn: { q: 'f_root', val: 'SÍ' }, text: 'Basado en tus estados financieros, ¿sabes cuánto vale tu negocio comercialmente hoy?' },
    { id: 'f_bas1', section: 'finance', dependsOn: { q: 'f_root', val: 'NO' }, text: '¿Cuáles son las principales razones por las que no llevas un control estricto actualmente?' },
    { id: 'f_bas2', section: 'finance', dependsOn: { q: 'f_root', val: 'NO' }, text: '¿Qué tipo de información crees que te hace falta para organizar tus números?' },
    { id: 'f_bas3', section: 'finance', dependsOn: { q: 'f_root', val: 'NO' }, text: '¿Qué herramientas o metodologías has intentado aplicar en el pasado sin éxito?' },

    { id: 'l2', section: 'legal', text: '¿Tienes contratos estructurados y firmados con proveedores clave o clientes grandes?' },
    { id: 'l3', section: 'legal', text: '¿Tienes claridad sobre tus obligaciones tributarias (impuestos locales y nacionales)?' },
    { id: 'l4', section: 'legal', text: '¿Registraste oficialmente el nombre y logo de tu marca ante la SIC u otra entidad?' },
    { id: 'l5', section: 'legal', text: '¿Cumples con normativas de protección de datos personales (Ley Habeas Data) con tus clientes?' },
    { id: 'l6', section: 'legal', text: '¿Tienes políticas internas (manuales de convivencia/contratos laborales) para tu equipo?' },
    { id: 'l7', section: 'legal', text: '¿Tienes identificados claramente los riesgos legales de tu actividad económica particular?' },
    { id: 'l8', section: 'legal', text: '¿Cuentas con asesoría legal o contable periódica para prevenir sanciones?' },
    { id: 'l9', section: 'legal', text: '¿Tienes seguros o mecanismos de protección del negocio (contra daños, responsabilidad civil, etc)?' },
    { id: 'l1_root', section: 'legal', text: '¿Tu negocio está formalmente registrado ante Cámara de Comercio y tienes RUT activo?', isBranchRoot: true },
    { id: 'l_adv1', section: 'legal', dependsOn: { q: 'l1_root', val: 'SÍ' }, text: '¿Realizas la renovación de tu matrícula mercantil a tiempo y mantienes tus actas al día?' },
    { id: 'l_adv2', section: 'legal', dependsOn: { q: 'l1_root', val: 'SÍ' }, text: '¿Aprovechas algún beneficio tributario por tu figura jurídica o por el tipo de contratación que manejas?' },
    { id: 'l_bas1', section: 'legal', dependsOn: { q: 'l1_root', val: 'NO' }, text: '¿Cuál es la barrera o temor principal por el cual aún no te has formalizado?' },
    { id: 'l_bas2', section: 'legal', dependsOn: { q: 'l1_root', val: 'NO' }, text: '¿Tienes un plan o fecha estipulada a corto plazo para realizar tu formalización comercial?' },

    { id: 'v2', section: 'sales', text: '¿Sabes calcular el precio de tus productos/servicios considerando costos fijos, variables y margen deseado?' },
    { id: 'v3', section: 'sales', text: '¿Conoces a la perfección a tu cliente ideal (edad, gustos, dolores, poder adquisitivo)?' },
    { id: 'v4', section: 'sales', text: '¿El equipo tiene metas comerciales mensuales claras y documentadas?' },
    { id: 'v5', section: 'sales', text: '¿Llevas una base de datos o registro histórico de tus clientes y sus compras?' },
    { id: 'v6', section: 'sales', text: '¿Qué estrategias de fidelización (recompras, cupones, membresías) implementas actualmente?' },
    { id: 'v7', section: 'sales', text: '¿Sabes exactamente cuál es el producto o servicio que mayor rentabilidad (no solo ingresos) le deja a la empresa?' },
    { id: 'v8', section: 'sales', text: '¿Tienes medida tu tasa de conversión (de cuántos interesados se genera una venta real)?' },
    { id: 'v9', section: 'sales', text: '¿Qué canal de venta y método de cierre usas con mayor éxito (chat, llamada, web, presencial)?' },
    { id: 'v10', section: 'sales', text: '¿Solicitas retroalimentación de forma sistemática a tus clientes después de la compra?' },
    { id: 'v1_root', section: 'sales', text: '¿Tienes documentado e implementado un embudo o proceso estructurado de ventas paso a paso?', isBranchRoot: true },
    { id: 'v_adv1', section: 'sales', dependsOn: { q: 'v1_root', val: 'SÍ' }, text: '¿En qué etapa específica de tu embudo de ventas identificas que ocurre la mayor fuga de prospectos?' },
    { id: 'v_adv2', section: 'sales', dependsOn: { q: 'v1_root', val: 'SÍ' }, text: '¿Utilizas algún software CRM para automatizar o hacer seguimiento al embudo?' },
    { id: 'v_bas1', section: 'sales', dependsOn: { q: 'v1_root', val: 'NO' }, text: 'Si no hay proceso estructurado, ¿cómo haces seguimiento para que un interesado no se enfríe y compre?' },
    { id: 'v_bas2', section: 'sales', dependsOn: { q: 'v1_root', val: 'NO' }, text: 'En tu día a día, ¿cuál sientes que es la mayor dificultad para lograr cerrar una venta?' },

    { id: 'c1', section: 'customer_service', text: '¿Tienes canales oficiales exclusivos para soporte, dudas o quejas (distintos a los de venta)?' },
    { id: 'c2', section: 'customer_service', text: '¿Tu tiempo promedio para dar una primera respuesta al cliente es menor a 24 horas?' },
    { id: 'c3', section: 'customer_service', text: '¿Cuentas con mensajes automatizados o plantillas para preguntas frecuentes?' },
    { id: 'c5', section: 'customer_service', text: '¿Tienes un documento claro de políticas de devolución, cambios o garantías a la vista del cliente?' },
    { id: 'c6', section: 'customer_service', text: '¿Tienes medición de referidos? (¿Sabes si tus clientes actuales te traen clientes nuevos?)' },
    { id: 'c7', section: 'customer_service', text: '¿Has realizado encuestas de satisfacción formales tipo NPS (Net Promoter Score)?' },
    { id: 'c8', section: 'customer_service', text: '¿Cómo calificas tú la experiencia post-venta del cliente en tu negocio de 1 a 10 y por qué?' },
    { id: 'c9', section: 'customer_service', text: '¿Recibes tú o tu equipo capacitación periódica en habilidades blandas y manejo de crisis?' },
    { id: 'c4_root', section: 'customer_service', text: '¿Registras sistemáticamente las PQR (Peticiones, Quejas y Reclamos) para sacar datos de mejora?', isBranchRoot: true },
    { id: 'c_adv1', section: 'customer_service', dependsOn: { q: 'c4_root', val: 'SÍ' }, text: '¿Cuál es el indicador principal que monitoreas para reducir el volumen de PQR mensuales?' },
    { id: 'c_adv2', section: 'customer_service', dependsOn: { q: 'c4_root', val: 'SÍ' }, text: 'Menciona un cambio real o mejora en tu producto/servicio que haya nacido del análisis de quejas.' },
    { id: 'c_bas1', section: 'customer_service', dependsOn: { q: 'c4_root', val: 'NO' }, text: 'Al no registrarlas formalmente, ¿cómo te aseguras de resolver de fondo quejas repetitivas?' },
    { id: 'c_bas2', section: 'customer_service', dependsOn: { q: 'c4_root', val: 'NO' }, text: '¿Tienen autonomía tus empleados para compensar a un cliente insatisfecho en el momento?' }
];

const INITIAL_DATA = {
    user: { email: '', password: '', firstName: '', lastName: '', phone: '' },
    business: { name: '', time: '', sector: '', teamSize: '', sales: '', websiteUrl: '', instaUrl: '', otherUrl: '' },
    marketing: {}, finance: {}, legal: {}, sales: {}, customer_service: {}
};

// --- COMPONENTE PRINCIPAL ---
export default function App() {
    const [view, setView] = useState('intro');
    const [formData, setFormData] = useState(INITIAL_DATA);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [activeTab, setActiveTab] = useState('text');
    
    // UI states
    const [showToast, setShowToast] = useState(false);
    
    // Login State
    const [loginPassword, setLoginPassword] = useState('');
    const [loginError, setLoginError] = useState('');
    const [hasLocalData, setHasLocalData] = useState(false);

    // Audio State
    const [isRecording, setIsRecording] = useState(false);
    const [audioTime, setAudioTime] = useState(0);
    const mediaRecorderRef = useRef(null);
    const audioIntervalRef = useRef(null);

    // Dynamic Flow
    const activeFlow = useMemo(() => {
        return questionsSchema.filter(q => {
            if (!q.dependsOn) return true;
            const parentAnswer = formData[q.section]?.[q.dependsOn.q];
            if (!parentAnswer) return false;
            return parentAnswer.branchChoice === q.dependsOn.val;
        });
    }, [formData]);

    // Check Local Storage on Mount
    useEffect(() => {
        const savedData = localStorage.getItem('diag_pro_data');
        if (savedData) {
            setHasLocalData(true);
        }
    }, []);

    // --- LOGIC HELPERS ---
    const updateSectionField = (section, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: { ...prev[section], [field]: value }
        }));
    };

    const updateQuestionData = (qId, section, dataFields) => {
        setFormData(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [qId]: { ...prev[section]?.[qId], ...dataFields }
            }
        }));
    };

    const countWords = (text) => {
        if (!text) return 0;
        return text.trim().split(/\s+/).filter(w => w.length > 0).length;
    };

    const formatTime = (sec) => {
        const m = Math.floor(sec / 60).toString().padStart(2, '0');
        const s = (sec % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const resetApp = () => {
        if(confirm('¿Estás seguro de que deseas reiniciar y borrar tu progreso?')) {
            localStorage.removeItem('diag_pro_data');
            localStorage.removeItem('diag_pro_state');
            setFormData(INITIAL_DATA);
            setView('intro');
            setCurrentIndex(0);
            setHasLocalData(false);
            setLoginPassword('');
            setShowToast(false);
        }
    };

    const saveProgress = () => {
        // En un entorno de backend (Supabase), aquí iría el llamado a la API enviando `formData` (JSON interno)
        localStorage.setItem('diag_pro_data', JSON.stringify(formData));
        localStorage.setItem('diag_pro_state', JSON.stringify({ view, currentIndex }));
        
        // Mostrar feedback visual sin exponer el JSON al usuario
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const attemptLogin = () => {
        try {
            const savedData = JSON.parse(localStorage.getItem('diag_pro_data'));
            if (savedData.user.password === loginPassword) {
                setFormData(savedData);
                const savedState = JSON.parse(localStorage.getItem('diag_pro_state'));
                if (savedState) {
                    setView(savedState.view === 'final' ? 'intro' : savedState.view);
                    setCurrentIndex(savedState.currentIndex || 0);
                } else {
                    setView('personal');
                }
            } else {
                setLoginError('Contraseña incorrecta');
            }
        } catch (e) {
            setLoginError('Error al leer datos guardados');
        }
    };

    // --- AUDIO LOGIC ---
    const handleStartRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            
            mediaRecorderRef.current.ondataavailable = (e) => {
                // En un entorno de backend real se enviaría el archivo aquí.
            };
            
            mediaRecorderRef.current.onstop = () => {
                stream.getTracks().forEach(track => track.stop());
                const q = activeFlow[currentIndex];
                updateQuestionData(q.id, q.section, { audioRecorded: true });
                setIsRecording(false);
                clearInterval(audioIntervalRef.current);
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            setAudioTime(0);

            audioIntervalRef.current = setInterval(() => {
                setAudioTime(prev => {
                    if (prev >= MAX_AUDIO_TIME - 1) {
                        handleStopRecording();
                        return MAX_AUDIO_TIME;
                    }
                    return prev + 1;
                });
            }, 1000);

        } catch (err) {
            alert('Permiso de micrófono denegado o no soportado en este dispositivo.');
        }
    };

    const handleStopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
        }
    };

    const deleteAudio = () => {
        const q = activeFlow[currentIndex];
        updateQuestionData(q.id, q.section, { audioRecorded: false });
    };

    // --- TOAST COMPONENT ---
    const renderToast = () => {
        if (!showToast) return null;
        return (
            <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-[#2D3436] text-white px-6 py-3 rounded-full font-medium text-sm shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] flex items-center gap-2 z-[100] fade-in">
                <CheckCircle className="w-4 h-4 text-[#00CEC9]" />
                <span>Progreso guardado correctamente</span>
            </div>
        );
    };

    // --- HEADER RENDER ---
    const renderHeader = () => {
        let stepInfo = { text: '', pct: 0, showStepper: false };
        let currentOverall = 0;
        let totalOverall = 2 + activeFlow.length;

        if (view === 'personal') {
            stepInfo.text = 'Paso 1 de 8 - Datos Personales';
            stepInfo.pct = 5;
        } else if (view === 'business') {
            stepInfo.text = 'Paso 2 de 8 - Datos del Negocio';
            stepInfo.pct = 15;
            currentOverall = 1;
        } else if (view === 'question') {
            const q = activeFlow[currentIndex];
            const currentStepNum = SECTIONS_ORDER.indexOf(q.section) + 3;
            stepInfo.text = `Paso ${currentStepNum} de 8 - ${SECTION_NAMES[q.section]}`;
            currentOverall = 2 + currentIndex;
            stepInfo.pct = Math.round((currentOverall / totalOverall) * 100);
            stepInfo.showStepper = true;
        }

        return (
            <header className="fixed top-0 w-full bg-white border-b border-[#DFE6E9] z-50 transition-all duration-300">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#6C5CE7] flex items-center justify-center text-white">
                            <BarChart2 className="w-4 h-4" />
                        </div>
                        <h1 className="font-['Poppins'] font-semibold text-[#2D3436] text-base hidden sm:block">Diagnóstico Pro</h1>
                    </div>
                    
                    {view !== 'intro' && view !== 'final' && (
                        <div className="flex items-center gap-4">
                            <button onClick={resetApp} className="hidden sm:flex items-center text-xs font-semibold text-[#636E72] hover:text-red-500 transition-colors">
                                <RotateCcw className="w-3 h-3 mr-1" /> Reiniciar
                            </button>
                            <button onClick={saveProgress} className="flex items-center gap-2 text-sm font-medium text-[#2D3436] bg-white border border-[#DFE6E9] px-4 py-1.5 rounded-lg hover:border-[#6C5CE7] hover:text-[#6C5CE7] transition-colors shadow-sm">
                                <Save className="w-4 h-4" />
                                <span className="hidden sm:inline">Guardar y continuar después</span>
                                <span className="sm:hidden">Guardar</span>
                            </button>
                        </div>
                    )}
                </div>

                {view !== 'intro' && view !== 'final' && (
                    <div className="w-full bg-gray-50 border-t border-[#DFE6E9] px-4 sm:px-6 py-3 flex flex-col transition-all">
                        <div className="max-w-6xl mx-auto w-full flex items-center justify-between mb-2">
                            <span className="text-xs sm:text-sm font-bold text-[#6C5CE7] tracking-wide uppercase">{stepInfo.text}</span>
                            <span className="text-sm font-bold text-[#2D3436]">{stepInfo.pct}%</span>
                        </div>
                        <div className="max-w-6xl mx-auto w-full h-2 bg-[#DFE6E9] rounded-full overflow-hidden">
                            <div className="h-full bg-[#6C5CE7] transition-all duration-700 ease-out" style={{ width: `${stepInfo.pct}%` }}></div>
                        </div>
                        
                        {stepInfo.showStepper && (
                            <div className="max-w-6xl mx-auto w-full mt-3 pt-3 border-t border-[#DFE6E9]/50 flex items-center gap-2 overflow-x-auto pb-1 stepper-container">
                                {SECTIONS_ORDER.map((sec, idx) => {
                                    const currentSecIdx = SECTIONS_ORDER.indexOf(activeFlow[currentIndex]?.section);
                                    const isPast = idx < currentSecIdx;
                                    const isCurrent = idx === currentSecIdx;
                                    const styles = isPast ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] border-[#6C5CE7]/20' : isCurrent ? 'bg-[#6C5CE7] text-white shadow-md border-[#6C5CE7]' : 'bg-gray-100 text-[#636E72] border-transparent opacity-60';
                                    
                                    return (
                                        <React.Fragment key={sec}>
                                            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap transition-all ${styles}`}>
                                                {isPast ? <Check className="w-3.5 h-3.5" /> : isCurrent ? <div className="w-2 h-2 rounded-full bg-white animate-pulse" /> : <span>{idx + 1}</span>}
                                                {SECTION_NAMES[sec]}
                                            </div>
                                            {idx < SECTIONS_ORDER.length - 1 && <div className="w-3 h-[1px] bg-[#DFE6E9] shrink-0" />}
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}
            </header>
        );
    };

    // --- VIEWS RENDERERS ---
    const renderIntro = () => (
        <div className="max-w-3xl w-full bg-white rounded-3xl p-8 sm:p-12 shadow-[0_10px_30px_-5px_rgba(108,92,231,0.08)] border border-[#DFE6E9] text-center animate-[slideUp_0.5s_ease-out]">
            <div className="w-20 h-20 bg-[#6C5CE7]/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <Compass className="w-10 h-10 text-[#6C5CE7]" />
            </div>
            <h2 className="font-['Poppins'] text-3xl sm:text-4xl font-bold text-[#2D3436] mb-6 leading-tight">Conoce el estado real de tu negocio</h2>
            
            <div className="space-y-4 text-[#636E72] text-lg mb-10 text-left bg-gray-50/50 p-6 rounded-2xl border border-[#DFE6E9]/50">
                <p className="flex items-start gap-3"><Target className="w-6 h-6 text-[#00CEC9] shrink-0" /> Este diagnóstico nos permitirá entender tu estado real y ayudarte a tomar mejores decisiones.</p>
                <p className="flex items-start gap-3"><Clock className="w-6 h-6 text-[#00CEC9] shrink-0" /> <strong>Duración estimada: 15 a 30 minutos.</strong> Está diseñado para profundizar, tómate tu tiempo.</p>
                <p className="flex items-start gap-3"><ShieldCheck className="w-6 h-6 text-[#00CEC9] shrink-0" /> Entre más honesto y detallado seas, más preciso será tu diagnóstico.</p>
                <p className="flex items-start gap-3"><Cloud className="w-6 h-6 text-[#00CEC9] shrink-0" /> Puedes guardar tu progreso y continuar en cualquier momento.</p>
            </div>

            {hasLocalData ? (
                <div className="bg-gray-50 p-6 rounded-2xl border border-[#DFE6E9] mb-6 max-w-md mx-auto">
                    <h3 className="font-bold text-[#2D3436] mb-2 flex items-center justify-center gap-2"><LockKeyhole className="w-4 h-4"/> Progreso Encontrado</h3>
                    <p className="text-sm text-[#636E72] mb-4">Ingresa tu contraseña para continuar donde lo dejaste.</p>
                    <input 
                        type="password" 
                        placeholder="Tu contraseña" 
                        className="w-full p-3 border border-[#DFE6E9] rounded-xl mb-2 focus:border-[#6C5CE7] focus:ring-[#6C5CE7]/10 outline-none"
                        value={loginPassword}
                        onChange={e => {setLoginPassword(e.target.value); setLoginError('');}}
                    />
                    {loginError && <p className="text-xs text-red-500 mb-2">{loginError}</p>}
                    <button onClick={attemptLogin} className="w-full bg-[#2D3436] text-white font-semibold py-3 rounded-xl hover:bg-black transition-colors">
                        Continuar Diagnóstico
                    </button>
                    <button onClick={resetApp} className="w-full text-xs text-[#636E72] mt-4 hover:text-red-500 underline">Borrar datos e iniciar de nuevo</button>
                </div>
            ) : (
                <button onClick={() => setView('personal')} className="w-full sm:w-auto bg-[#6C5CE7] hover:bg-[#6C5CE7]/90 text-white font-semibold text-lg py-4 px-10 rounded-xl shadow-lg shadow-[#6C5CE7]/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2 mx-auto">
                    <span>Comenzar diagnóstico</span>
                    <ArrowRight className="w-5 h-5" />
                </button>
            )}
        </div>
    );

    const renderPersonal = () => {
        const d = formData.user;
        const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email);
        const phoneClean = d.phone.replace(/\s+/g, ''); 
        const isPhoneValid = /^(?:\+57)?3\d{9}$/.test(phoneClean);
        const isValid = isEmailValid && isPhoneValid && d.firstName && d.lastName && d.password.length >= 6;

        return (
            <div className="w-full max-w-4xl pb-10 animate-[fadeIn_0.4s]">
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-[#6C5CE7]/10 text-[#6C5CE7] rounded-full flex items-center justify-center mx-auto mb-4">
                        <User className="w-8 h-8" />
                    </div>
                    <h2 className="font-['Poppins'] text-3xl font-bold text-[#2D3436] mb-2">Datos Personales</h2>
                    <p className="text-[#636E72]">Crea tu cuenta para guardar el progreso y acceder al reporte.</p>
                </div>

                <div className="bg-white border border-[#DFE6E9] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-[#2D3436] mb-1">Correo electrónico</label>
                            <input type="email" placeholder="Ej. tu@correo.com" className="w-full p-3 border border-[#DFE6E9] rounded-xl focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 outline-none transition-all" 
                                value={d.email} onChange={e => updateSectionField('user', 'email', e.target.value)} />
                            {d.email && !isEmailValid && <p className="text-xs text-red-500 mt-1">Correo inválido.</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-[#2D3436] mb-1">Contraseña (Min 6 caracteres)</label>
                            <input type="password" placeholder="Para retomar después" className="w-full p-3 border border-[#DFE6E9] rounded-xl focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 outline-none transition-all" 
                                value={d.password} onChange={e => updateSectionField('user', 'password', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-[#2D3436] mb-1">Nombres</label>
                            <input type="text" placeholder="Ej. Juan Carlos" className="w-full p-3 border border-[#DFE6E9] rounded-xl focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 outline-none transition-all" 
                                value={d.firstName} onChange={e => updateSectionField('user', 'firstName', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-[#2D3436] mb-1">Apellidos</label>
                            <input type="text" placeholder="Ej. Pérez" className="w-full p-3 border border-[#DFE6E9] rounded-xl focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 outline-none transition-all" 
                                value={d.lastName} onChange={e => updateSectionField('user', 'lastName', e.target.value)} />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-[#2D3436] mb-1">Número de contacto (Colombia)</label>
                            <input type="tel" placeholder="+57 300 000 0000" className="w-full p-3 border border-[#DFE6E9] rounded-xl focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 outline-none transition-all" 
                                value={d.phone || '+57 '} onChange={e => updateSectionField('user', 'phone', e.target.value)} />
                            {phoneClean.length > 3 && !isPhoneValid && <p className="text-xs text-red-500 mt-1">Debe contener 10 dígitos (Ej: +57 3001234567).</p>}
                        </div>
                    </div>
                </div>

                <div className="flex justify-end mt-8">
                    <button disabled={!isValid} onClick={() => setView('business')} className="bg-[#2D3436] hover:bg-black text-white font-semibold py-3 px-8 rounded-xl shadow-md transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                        <span>Siguiente Paso</span>
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        );
    };

    const renderBusiness = () => {
        const d = formData.business;
        const isValid = d.name && d.sector && d.teamSize && d.time && d.sales;

        const RadioOption = ({ group, value, label }) => (
            <div className="relative">
                <input type="radio" id={`${group}_${value}`} name={group} value={value} checked={d[group] === value} onChange={e => updateSectionField('business', group, e.target.value)} className="peer sr-only" />
                <label htmlFor={`${group}_${value}`} className="flex items-center justify-center p-3 border border-[#DFE6E9] rounded-xl cursor-pointer text-sm font-medium transition-all peer-checked:border-[#6C5CE7] peer-checked:bg-[#6C5CE7]/5 peer-checked:text-[#6C5CE7] hover:bg-gray-50 text-center h-full">
                    {label}
                </label>
            </div>
        );

        return (
            <div className="w-full max-w-4xl pb-10 animate-[fadeIn_0.4s]">
                <div className="flex items-center gap-2 mb-6 cursor-pointer text-[#636E72] hover:text-[#2D3436] transition-colors w-max" onClick={() => setView('personal')}>
                    <ArrowLeft className="w-4 h-4" /> <span className="text-sm font-medium">Volver</span>
                </div>

                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-[#6C5CE7]/10 text-[#6C5CE7] rounded-full flex items-center justify-center mx-auto mb-4">
                        <Briefcase className="w-8 h-8" />
                    </div>
                    <h2 className="font-['Poppins'] text-3xl font-bold text-[#2D3436] mb-2">Datos del Emprendimiento</h2>
                    <p className="text-[#636E72]">Contexto general necesario para personalizar tu diagnóstico.</p>
                </div>

                <div className="bg-white border border-[#DFE6E9] rounded-2xl p-6 sm:p-8 shadow-sm space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-[#2D3436] mb-1">Nombre del emprendimiento</label>
                            <input type="text" placeholder="Ej. Mi Gran Empresa S.A.S" className="w-full p-3 border border-[#DFE6E9] rounded-xl focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 outline-none transition-all" 
                                value={d.name} onChange={e => updateSectionField('business', 'name', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-[#2D3436] mb-1">Sector del negocio</label>
                            <select className="w-full p-3 border border-[#DFE6E9] rounded-xl focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 outline-none bg-white transition-all" 
                                value={d.sector} onChange={e => updateSectionField('business', 'sector', e.target.value)}>
                                <option value="" disabled>Selecciona un sector</option>
                                {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-[#2D3436] mb-1">Número de personas en el equipo</label>
                            <input type="number" min="1" placeholder="Ej. 3" className="w-full p-3 border border-[#DFE6E9] rounded-xl focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 outline-none transition-all" 
                                value={d.teamSize} onChange={e => updateSectionField('business', 'teamSize', e.target.value)} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#2D3436] mb-3">Tiempo de funcionamiento</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <RadioOption group="time" value="Menos de 1 año" label="Menos de 1 año" />
                            <RadioOption group="time" value="1 a 3 años" label="1 a 3 años" />
                            <RadioOption group="time" value="3 a 6 años" label="3 a 6 años" />
                            <RadioOption group="time" value="Más de 6 años" label="Más de 6 años" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#2D3436] mb-3">Promedio mensual de ventas</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <RadioOption group="sales" value="No tengo ventas aún" label="Cero (0)" />
                            <RadioOption group="sales" value="Menos de 2 millones" label="< $2 Millones" />
                            <RadioOption group="sales" value="Entre 2 a 10 millones" label="$2 a $10 M" />
                            <RadioOption group="sales" value="Más de 10 millones" label="> $10 Millones" />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-[#DFE6E9]">
                        <h3 className="font-['Poppins'] font-semibold text-lg text-[#2D3436] mb-4 flex items-center"><Globe className="w-5 h-5 mr-2 text-[#6C5CE7]" /> Presencia Digital (Opcional)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-[#2D3436] mb-1">Sitio Web</label>
                                <input type="url" placeholder="www.miempresa.com" className="w-full p-2.5 border border-[#DFE6E9] rounded-xl text-sm outline-none focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 transition-all" 
                                    value={d.websiteUrl} onChange={e => updateSectionField('business', 'websiteUrl', e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-[#2D3436] mb-1">Instagram URL/@</label>
                                <input type="text" placeholder="@mi_empresa" className="w-full p-2.5 border border-[#DFE6E9] rounded-xl text-sm outline-none focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 transition-all" 
                                    value={d.instaUrl} onChange={e => updateSectionField('business', 'instaUrl', e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-[#2D3436] mb-1">Otra Red (Fb, LinkedIn)</label>
                                <input type="url" placeholder="URL o usuario" className="w-full p-2.5 border border-[#DFE6E9] rounded-xl text-sm outline-none focus:border-[#6C5CE7] focus:ring-4 focus:ring-[#6C5CE7]/10 transition-all" 
                                    value={d.otherUrl} onChange={e => updateSectionField('business', 'otherUrl', e.target.value)} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-center mt-8">
                    <span className="text-sm text-[#636E72] flex items-center gap-2"><Lock className="w-4 h-4" /> Confidencial</span>
                    <button disabled={!isValid} onClick={() => { setCurrentIndex(0); setView('question'); }} className="bg-[#2D3436] hover:bg-black text-white font-semibold py-3 px-8 rounded-xl shadow-md transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                        <span>Comenzar Preguntas</span>
                        <Play className="w-5 h-5" />
                    </button>
                </div>
            </div>
        );
    };

    const renderQuestion = () => {
        const q = activeFlow[currentIndex];
        if (!q) {
            setView('final');
            return null;
        }

        const data = formData[q.section]?.[q.id] || { text: '', noInfo: false, branchChoice: null, audioRecorded: false };
        const mode = activeTab;
        
        // Validación de contenido real
        const wordsCount = countWords(data.text);
        const textIsValid = wordsCount >= MIN_WORDS && wordsCount <= MAX_WORDS;
        const hasText = data.text && data.text.trim().length > 0;
        const hasAudio = data.audioRecorded;
        
        let canAdvance = false;
        if (q.isBranchRoot && !data.branchChoice) canAdvance = false;
        else if (data.noInfo) canAdvance = textIsValid;
        else if (mode === 'text' || hasText) canAdvance = textIsValid;
        else if (mode === 'audio' || hasAudio) canAdvance = hasAudio;

        const handleBranch = (val) => updateQuestionData(q.id, q.section, { branchChoice: val });
        const toggleNoInfo = () => updateQuestionData(q.id, q.section, { noInfo: !data.noInfo, text: '', audioRecorded: false });

        return (
            <div className="w-full max-w-4xl pb-10 animate-[fadeIn_0.4s]" key={q.id}>
                <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 bg-[#6C5CE7]/10 text-[#6C5CE7] text-xs font-bold rounded-md tracking-wider uppercase border border-[#6C5CE7]/20">
                        Pregunta {currentIndex + 1} de {activeFlow.length}
                    </span>
                </div>

                <h3 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#2D3436] mb-8 leading-relaxed max-w-3xl">{q.text}</h3>

                {q.isBranchRoot && (
                    <div className="mb-8 p-6 bg-gray-50 border border-[#DFE6E9] rounded-2xl">
                        <label className="block text-sm font-semibold text-[#2D3436] mb-4 flex items-center"><GitBranch className="w-4 h-4 mr-2 text-[#6C5CE7]"/>Selecciona una opción para detallar tu situación:</label>
                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={() => handleBranch('SÍ')} className={`p-3 border rounded-xl text-sm font-bold transition-all ${data.branchChoice === 'SÍ' ? 'border-[#6C5CE7] bg-[#6C5CE7]/5 text-[#6C5CE7] shadow-[0_0_0_2px_rgba(108,92,231,0.1)]' : 'border-[#DFE6E9] bg-white hover:bg-gray-50 text-[#2D3436]'}`}>SÍ</button>
                            <button onClick={() => handleBranch('NO')} className={`p-3 border rounded-xl text-sm font-bold transition-all ${data.branchChoice === 'NO' ? 'border-[#6C5CE7] bg-[#6C5CE7]/5 text-[#6C5CE7] shadow-[0_0_0_2px_rgba(108,92,231,0.1)]' : 'border-[#DFE6E9] bg-white hover:bg-gray-50 text-[#2D3436]'}`}>NO</button>
                        </div>
                    </div>
                )}

                <div className={(q.isBranchRoot && !data.branchChoice) ? 'opacity-40 pointer-events-none filter grayscale transition-all duration-300' : 'transition-all duration-300'}>
                    
                    <div className="flex justify-start mb-6">
                        <button onClick={toggleNoInfo} className={`border rounded-lg p-3 transition-all flex items-center gap-3 select-none w-max shadow-sm ${data.noInfo ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'}`}>
                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${data.noInfo ? 'bg-red-500 border-red-500 text-white' : 'border-gray-300 bg-white'}`}>
                                {data.noInfo && <Check className="w-3 h-3" />}
                            </div>
                            <span className={`text-sm font-semibold leading-none ${data.noInfo ? 'text-red-700' : 'text-[#2D3436]'}`}>No cuento con esta información</span>
                        </button>
                    </div>

                    <div className="bg-white border border-[#DFE6E9] rounded-2xl shadow-sm overflow-hidden mb-6">
                        
                        {!data.noInfo && (
                            <div className="flex items-center gap-2 p-3 bg-blue-50 border-b border-blue-100 text-blue-800 text-sm">
                                <Info className="w-4 h-4 shrink-0 text-blue-500" />
                                <p>Elige responder con <strong>texto o audio</strong>. Se admitirá solo un formato a la vez.</p>
                            </div>
                        )}

                        <div className="flex border-b border-[#DFE6E9] bg-gray-50/30">
                            <button onClick={() => setActiveTab('text')} className={`flex-1 py-3.5 flex items-center justify-center gap-2 font-medium transition-colors text-sm ${mode === 'text' ? 'text-[#6C5CE7] border-b-2 border-[#6C5CE7] bg-[#6C5CE7]/5' : 'text-[#636E72] hover:text-[#2D3436]'}`}>
                                <FileText className="w-4 h-4" /> Texto
                            </button>
                            <button disabled={data.noInfo} onClick={() => setActiveTab('audio')} className={`flex-1 py-3.5 flex items-center justify-center gap-2 font-medium transition-colors text-sm ${mode === 'audio' ? 'text-[#6C5CE7] border-b-2 border-[#6C5CE7] bg-[#6C5CE7]/5' : 'text-[#636E72] hover:text-[#2D3436]'} ${data.noInfo ? 'opacity-30 cursor-not-allowed bg-gray-100' : ''}`}>
                                <Mic className="w-4 h-4" /> Audio
                            </button>
                        </div>

                        <div className="p-6 sm:p-8">
                            {mode === 'text' || data.noInfo ? (
                                <div>
                                    <textarea 
                                        disabled={hasAudio}
                                        className={`w-full min-h-[160px] border rounded-xl p-5 text-[#2D3436] resize-none transition-all outline-none focus:ring-4 focus:ring-[#6C5CE7]/10 ${hasAudio ? 'bg-gray-100 cursor-not-allowed opacity-60 border-[#DFE6E9]' : (wordsCount > MAX_WORDS ? 'bg-white border-red-500 focus:border-red-500' : 'bg-white border-[#DFE6E9] focus:border-[#6C5CE7]')}`}
                                        placeholder={hasAudio ? "⚠️ Has grabado un audio. Para responder con texto, borra el audio grabado en la otra pestaña." : (data.noInfo ? "Campo Obligatorio: Explica brevemente por qué no cuentas con esta información..." : "Escribe tu respuesta detalladamente...")}
                                        value={data.text || ''}
                                        onChange={e => updateQuestionData(q.id, q.section, { text: e.target.value })}
                                    />
                                    <div className="flex justify-between items-center mt-3">
                                        <span className={`text-xs font-medium flex items-center gap-1 ${data.noInfo ? 'text-red-500' : 'text-[#636E72]'}`}>
                                            <Info className="w-3 h-3" /> Min {MIN_WORDS} - Max {MAX_WORDS} palabras
                                        </span>
                                        <span className={`text-sm font-bold ${wordsCount > MAX_WORDS ? 'text-red-500' : wordsCount >= MIN_WORDS ? 'text-[#6C5CE7]' : 'text-[#636E72]'}`}>
                                            {wordsCount} / {MAX_WORDS}
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-6">
                                    {!data.audioRecorded ? (
                                        <div className="text-center w-full">
                                            {!isRecording ? (
                                                <>
                                                    <button 
                                                        disabled={hasText} 
                                                        onClick={handleStartRecording} 
                                                        className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 transition-all ${hasText ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-[#6C5CE7]/10 text-[#6C5CE7] hover:bg-[#6C5CE7]/20'}`}
                                                    >
                                                        <Mic className="w-8 h-8" />
                                                    </button>
                                                    
                                                    {hasText ? (
                                                        <p className="text-sm text-red-500 font-medium">⚠️ Has escrito una respuesta. Borra el texto para poder grabar un audio.</p>
                                                    ) : (
                                                        <>
                                                            <p className="font-medium text-[#2D3436] mb-1">Grabar nota de voz</p>
                                                            <p className="text-sm text-[#636E72]">Máximo 2 minutos.</p>
                                                        </>
                                                    )}
                                                </>
                                            ) : (
                                                <div className="mt-2 bg-red-50 border border-red-100 rounded-xl p-4 w-full max-w-sm mx-auto flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                                                        <span className="font-semibold text-red-600 font-mono text-lg">{formatTime(audioTime)}</span>
                                                    </div>
                                                    <button onClick={handleStopRecording} className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors">
                                                        <Square className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="w-full bg-[#6C5CE7]/5 border border-[#6C5CE7]/20 rounded-xl p-6 text-center">
                                            <div className="w-16 h-16 bg-[#6C5CE7] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                                                <Check className="w-8 h-8" />
                                            </div>
                                            <h4 className="font-semibold text-[#2D3436] text-lg mb-1">Audio guardado exitosamente</h4>
                                            <button onClick={deleteAudio} className="text-[#6C5CE7] font-medium text-sm flex items-center justify-center gap-2 mx-auto mt-4 hover:text-[#2D3436] transition-colors">
                                                <RotateCcw className="w-4 h-4" /> Borrar audio y grabar de nuevo
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#DFE6E9]">
                    <button onClick={() => currentIndex > 0 ? setCurrentIndex(currentIndex - 1) : setView('business')} className="flex items-center gap-2 text-[#636E72] hover:text-[#2D3436] font-medium px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100">
                        <ArrowLeft className="w-5 h-5" /> Anterior
                    </button>
                    <button disabled={!canAdvance} onClick={() => { currentIndex < activeFlow.length - 1 ? setCurrentIndex(currentIndex + 1) : setView('final'); setActiveTab('text'); window.scrollTo(0,0); }} className="bg-[#2D3436] hover:bg-black text-white font-semibold py-3 px-8 rounded-xl shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                        <span>Siguiente</span>
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        );
    };

    const renderFinal = () => {
        return (
            <div className="max-w-2xl w-full bg-white rounded-3xl p-8 sm:p-12 shadow-[0_10px_30px_-5px_rgba(108,92,231,0.08)] border border-[#DFE6E9] animate-[slideUp_0.5s] text-center">
                <div className="w-24 h-24 bg-[#00CEC9]/10 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                    <CheckCircle className="w-12 h-12 text-[#00CEC9] relative z-10 bg-white rounded-full" />
                    <div className="absolute inset-0 bg-[#00CEC9]/20 rounded-full animate-ping opacity-50"></div>
                </div>
                
                <h2 className="font-['Poppins'] text-3xl sm:text-4xl font-bold text-[#2D3436] mb-4">¡Diagnóstico Completado! 🙌</h2>
                <p className="text-lg text-[#636E72] mb-10">Tus datos han sido procesados y guardados exitosamente. Pronto recibirás tu plan de acción estructurado con nuestras recomendaciones.</p>

                <button onClick={resetApp} className="bg-[#2D3436] hover:bg-black text-white font-semibold text-lg py-4 px-12 rounded-xl shadow-lg transition-all hover:-translate-y-1 w-full sm:w-auto inline-block">
                    Cerrar sesión y Finalizar
                </button>
            </div>
        );
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700&display=swap');
                body { background-color: #FFFFFF !important; font-family: 'Inter', sans-serif; color: #2D3436; }
                ::-webkit-scrollbar { width: 6px; }
                ::-webkit-scrollbar-track { background: #FFFFFF; }
                ::-webkit-scrollbar-thumb { background: #DFE6E9; border-radius: 10px; }
                .stepper-container::-webkit-scrollbar { height: 4px; }
                .fade-in { animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                .slide-up { animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
            
            {renderHeader()}
            <main className="flex-grow pt-40 pb-24 px-4 sm:px-6 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
                {view === 'intro' && renderIntro()}
                {view === 'personal' && renderPersonal()}
                {view === 'business' && renderBusiness()}
                {view === 'question' && renderQuestion()}
                {view === 'final' && renderFinal()}
            </main>
            {renderToast()}
        </>
    );
}