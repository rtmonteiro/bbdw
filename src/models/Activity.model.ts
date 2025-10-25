export interface ISchedule {
    activities: IActivity[];
}

export interface IActivity {
    sysid_atividade: string
    criado_em: string
    atualizado_em: string
    atualizacoes: string
    data: string
    hora_inicio: string
    hora_termino: string
    espaco: string
    trilha: string
    ocupado: boolean
    tipo_atividade: string
    atividade: string
    descricao_atividade: string
    atv_participacoes: IAtvParticipac[]
}

export interface IAtvParticipac {
    sysid_participante: string
    nome: string
    papel: string
    cargo: string
    expositor: string
}