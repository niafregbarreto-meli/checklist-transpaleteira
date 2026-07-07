// Inicialização do formulário
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('checklistForm');
    const inspectionDate = document.getElementById('inspectionDate');

    // Definir data de hoje por padrão
    const today = new Date().toISOString().split('T')[0];
    inspectionDate.value = today;

    // Event listeners
    form.addEventListener('submit', handleSubmit);
    form.addEventListener('change', updateStatus);

    // Adicionar listeners para checkboxes
    const checkboxes = document.querySelectorAll('.item-check');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateSectionStatus);
    });
});

/**
 * Atualizar status geral da inspeção
 */
function updateStatus() {
    const form = document.getElementById('checklistForm');
    const allCheckboxes = document.querySelectorAll('.item-check');
    const checkedBoxes = document.querySelectorAll('.item-check:checked');

    const statusMessage = document.getElementById('statusMessage');
    const statusIndicator = document.querySelector('.status-indicator');
    const totalItems = allCheckboxes.length;
    const checkedItems = checkedBoxes.length;
    const percentage = Math.round((checkedItems / totalItems) * 100);

    // Atualizar mensagem e indicador
    if (checkedItems === 0) {
        statusMessage.textContent = 'Preencha o checklist para determinar a situação do equipamento';
        statusIndicator.className = 'status-indicator ok';
    } else if (checkedItems < totalItems) {
        statusMessage.textContent = `Progresso: ${checkedItems} de ${totalItems} itens verificados (${percentage}%)`;
        statusIndicator.className = 'status-indicator warning';
    } else {
        statusMessage.textContent = '✓ Todos os itens foram verificados. Equipamento liberado para uso.';
        statusIndicator.className = 'status-indicator complete';
        statusIndicator.style.animation = 'none';
    }
}

/**
 * Atualizar status de uma seção
 */
function updateSectionStatus(e) {
    const section = e.target.dataset.section;
    const sectionItems = document.querySelectorAll(`input[data-section="${section}"]`);
    const sectionChecked = document.querySelectorAll(`input[data-section="${section}"]:checked`);

    const sectionElement = e.target.closest('.checklist-section');
    const statusBadge = sectionElement?.querySelector('.section-status');

    if (statusBadge) {
        if (sectionChecked.length === 0) {
            statusBadge.className = 'section-status ok';
            statusBadge.textContent = 'Pendente';
        } else if (sectionChecked.length < sectionItems.length) {
            statusBadge.className = 'section-status warning';
            statusBadge.textContent = `${sectionChecked.length}/${sectionItems.length} Completo`;
        } else {
            statusBadge.className = 'section-status complete';
            statusBadge.textContent = '✓ Completo';
        }
    }
}

/**
 * Validar o formulário
 */
function validateForm() {
    const form = document.getElementById('checklistForm');
    const operatorName = document.getElementById('operatorName').value.trim();
    const equipmentId = document.getElementById('equipmentId').value.trim();
    const allCheckboxes = document.querySelectorAll('.item-check');
    const checkedBoxes = document.querySelectorAll('.item-check:checked');

    if (!operatorName) {
        alert('Por favor, insira o nome do operador');
        return false;
    }

    if (!equipmentId) {
        alert('Por favor, insira o ID da transpaleteira');
        return false;
    }

    if (checkedBoxes.length === 0) {
        alert('Por favor, marque pelo menos um item do checklist');
        return false;
    }

    if (checkedBoxes.length < allCheckboxes.length) {
        const confirmed = confirm(
            `Você completou apenas ${checkedBoxes.length} de ${allCheckboxes.length} itens. Tem certeza que deseja finalizar?\n\nRecomenda-se completar todos os itens para garantir a segurança do operador.`
        );
        if (!confirmed) {
            return false;
        }
    }

    return true;
}

/**
 * Coletar dados do formulário
 */
function collectFormData() {
    const data = {
        operador: document.getElementById('operatorName').value,
        equipamento_id: document.getElementById('equipmentId').value,
        data_inspecao: document.getElementById('inspectionDate').value,
        observacoes_gerais: document.getElementById('generalNotes').value,
        secoes: {}
    };

    // Coletar dados de cada seção
    const sections = [1, 2, 3];
    sections.forEach(sectionNum => {
        const sectionCheckboxes = document.querySelectorAll(`input[data-section="${sectionNum}"]`);
        data.secoes[`secao_${sectionNum}`] = [];

        sectionCheckboxes.forEach(checkbox => {
            const itemData = {
                id: checkbox.id,
                nome: checkbox.nextElementSibling?.querySelector('.item-title')?.textContent || '',
                verificado: checkbox.checked,
                observacoes: checkbox.closest('.checklist-item')?.querySelector('.item-notes')?.value || ''
            };
            data.secoes[`secao_${sectionNum}`].push(itemData);
        });
    });

    return data;
}

/**
 * Salvar dados (simulado - em produção seria enviado para um servidor)
 */
function saveChecklistData(data) {
    // Salvar no localStorage para demonstração
    const timestamp = new Date().toISOString();
    const checklist = {
        ...data,
        timestamp,
        id: `CHECKLIST-${Date.now()}`
    };

    // Recuperar histórico de checklists
    let history = JSON.parse(localStorage.getItem('checklistHistory') || '[]');
    history.push(checklist);

    // Manter apenas os últimos 100 checklists
    if (history.length > 100) {
        history = history.slice(-100);
    }

    localStorage.setItem('checklistHistory', JSON.stringify(history));

    console.log('Checklist salvo:', checklist);
    return checklist;
}

/**
 * Gerar relatório em PDF (simulado)
 */
function generateReport(data) {
    let report = '';
    report += `RELATÓRIO DE INSPEÇÃO DE TRANSPALETEIRA\n`;
    report += `${'='.repeat(50)}\n\n`;
    report += `INFORMAÇÕES GERAIS\n`;
    report += `${'-'.repeat(50)}\n`;
    report += `Operador: ${data.operador}\n`;
    report += `ID da Transpaleteira: ${data.equipamento_id}\n`;
    report += `Data da Inspeção: ${new Date(data.data_inspecao).toLocaleDateString('pt-BR')}\n`;
    report += `Hora: ${new Date().toLocaleTimeString('pt-BR')}\n\n`;

    // Detalhes por seção
    Object.entries(data.secoes).forEach(([secaoKey, items]) => {
        const secaoNum = secaoKey.split('_')[1];
        const secaoTitles = {
            '1': 'Inspeção Visual e Estrutural',
            '2': 'Sistema Hidráulico e Comandos',
            '3': 'Equipamentos Elétricos'
        };

        report += `SEÇÃO ${secaoNum}: ${secaoTitles[secaoNum]}\n`;
        report += `${'-'.repeat(50)}\n`;

        items.forEach(item => {
            const status = item.verificado ? '✓' : '✗';
            report += `${status} ${item.nome}\n`;
            if (item.observacoes) {
                report += `  Obs: ${item.observacoes}\n`;
            }
        });

        report += '\n';
    });

    if (data.observacoes_gerais) {
        report += `OBSERVAÇÕES GERAIS\n`;
        report += `${'-'.repeat(50)}\n`;
        report += `${data.observacoes_gerais}\n\n`;
    }

    return report;
}

/**
 * Enviar para servidor (simular com console log)
 */
function submitToServer(data) {
    return new Promise((resolve) => {
        console.log('Enviando dados para servidor:', data);

        // Simular requisição HTTP
        setTimeout(() => {
            resolve({
                success: true,
                message: 'Checklist registrado com sucesso',
                id: `CHECKLIST-${Date.now()}`
            });
        }, 500);
    });
}

/**
 * Manipular submissão do formulário
 */
async function handleSubmit(e) {
    e.preventDefault();

    // Validar
    if (!validateForm()) {
        return;
    }

    // Coletar dados
    const data = collectFormData();

    // Salvar localmente
    const savedChecklist = saveChecklistData(data);

    // Gerar relatório
    const report = generateReport(data);
    console.log(report);

    // Enviar para servidor
    try {
        const response = await submitToServer(data);

        if (response.success) {
            // Mostrar mensagem de sucesso
            showSuccessMessage();

            // Limpar formulário
            document.getElementById('checklistForm').reset();

            // Definir data de hoje novamente
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('inspectionDate').value = today;

            // Log dos dados salvos
            console.log('Checklist ID:', savedChecklist.id);
            console.log('Dados salvos com sucesso');
        }
    } catch (error) {
        console.error('Erro ao salvar checklist:', error);
        alert('Erro ao salvar o checklist. Tente novamente.');
    }
}

/**
 * Mostrar mensagem de sucesso
 */
function showSuccessMessage() {
    const form = document.getElementById('checklistForm');
    const successMessage = document.getElementById('successMessage');

    // Esconder formulário
    form.style.display = 'none';

    // Mostrar mensagem
    successMessage.classList.remove('hidden');

    // Scroll para a mensagem
    successMessage.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Exportar dados para CSV
 */
function exportToCSV() {
    const history = JSON.parse(localStorage.getItem('checklistHistory') || '[]');

    if (history.length === 0) {
        alert('Nenhum checklist salvo para exportar');
        return;
    }

    let csv = 'ID,Data,Operador,Equipamento,Status\n';

    history.forEach(checklist => {
        const totalItems = Object.values(checklist.secoes).reduce((sum, items) => sum + items.length, 0);
        const checkedItems = Object.values(checklist.secoes).reduce((sum, items) => {
            return sum + items.filter(item => item.verificado).length;
        }, 0);

        const status = checkedItems === totalItems ? 'Completo' : 'Parcial';
        csv += `${checklist.id},"${checklist.data_inspecao}","${checklist.operador}","${checklist.equipamento_id}","${status}"\n`;
    });

    // Download
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `checklists-transpaleteira-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Exportar função para uso global
window.exportToCSV = exportToCSV;
