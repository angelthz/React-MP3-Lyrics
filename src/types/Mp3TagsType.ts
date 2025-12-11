export interface Root {
    TIT2: string
    TPE1: string
    TRCK: string
    TALB: string
    TPOS: string
    TCON: string
    TDAT: string
    TLEN: string
    IPLS: string
    TYER: string
    TBPM: string
    TPE2: string
    TSRC: string
    TPUB: string
    TXXX: Txxx[]
    TEXT: string
    COMM: Comm[]
    TCOP: string
    USLT: Uslt[]
    SYLT: Sylt[]
    APIC: Apic[]
}

export interface Txxx {
    description: string
    text: string
}

export interface Comm {
    language: string
    descriptor: string
    text: string
}

/**
 * plain lyrics
 */
export interface Uslt {
    language: string
    descriptor: string
    text: string
}

/**
 * sync lyrics
 */
export interface Sylt {
    language: string
    format: number
    type: number
    descriptor: string
    data: Daum[]
    lyrics: string
}
/**
 * sync lyrics data
 */
export interface Daum {
    time: number
    line: string
}

export interface Apic {
    format: string
    type: number
    description: string
    data: number[]
}
