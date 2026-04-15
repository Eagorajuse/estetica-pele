const RulesEngine = {
    evaluate(answers) {
        let diagnosis = {
            skinType: 'Pele Normal',
            acneLevel: 'Nenhum',
            safeFailTriggered: false,
            recommendations: []
        };

        // Regras de Biotipo
        if (answers.oiliness === 'seca') diagnosis.skinType = 'Pele Seca';
        if (answers.oiliness === 'mista') diagnosis.skinType = 'Pele Mista';
        if (answers.oiliness === 'oleosa') diagnosis.skinType = 'Pele Oleosa';

        // Regras de Acne
        if (answers.acne === 'leve') diagnosis.acneLevel = 'Leve (Grau 1)';
        if (answers.acne === 'moderada') diagnosis.acneLevel = 'Moderada (Grau 2)';
        if (answers.acne === 'severa') diagnosis.acneLevel = 'Severa (Grau 3 ou 4)';

        // SAFE-FAIL RULE da FITEC:
        // Se a pessoa reporta acne severa OU muita sensibilidade, o sistema retém ácidos e alerta.
        if (answers.acne === 'severa' || answers.sensitivity === 'sim') {
            diagnosis.safeFailTriggered = true;
            diagnosis.recommendations.push("❌ SUSPENDER uso de AHA, BHA ou esfoliantes físicos.");
            diagnosis.recommendations.push("✅ Focar apeans em Higienização Suave (Syndet).");
            diagnosis.recommendations.push("✅ Hidratação focada na recuperação da barreira cutânea (Ceramidas).");
            diagnosis.recommendations.push("🏥 Agendar consulta com especialista imediatamente devido ao risco inflamatório.");
        } else {
            // Recomendações normais preventivas
            if (diagnosis.skinType === 'Pele Oleosa') {
                diagnosis.recommendations.push("✅ Higienização 2x ao dia com Gel de Limpeza (Ácido Salicílico 2%).");
                diagnosis.recommendations.push("✅ Hidratação com Gel-creme ou Sérum (Toque seco, sem óleo).");
            } else if (diagnosis.skinType === 'Pele Seca') {
                diagnosis.recommendations.push("✅ Higienização com Emulsão ou Leite de Limpeza.");
                diagnosis.recommendations.push("✅ Hidratação intensa com cremes espessos (veículo creme).");
            } else {
                diagnosis.recommendations.push("✅ Higienização suave diária.");
                diagnosis.recommendations.push("✅ Hidratação leve nas áreas normais e seborreguladora na zona T.");
            }
            
            diagnosis.recommendations.push("✅ Proteção Solar FPS 30+ (mínimo) todos os dias, reaplicando a cada 3h.");
        }

        return diagnosis;
    }
};
