export type Language = 'en' | 'id';

export interface Fragment {
    id: number;
    title: string;
    content: string;
}

export interface TranslationSet {
    loading: string;
    scanning: string;
    detected: string;
    bypass: string;
    accessible: string;
    title: string;
    subtitle: string;
    enter: string;
    standby: string;
    analysis: string;
    sub_analysis: string;
    analyzing: string;
    memories_span: string;
    memories_title: string;
    playlist_title: string;
    playlist_sub: string;
    failure_title: string;
    failure_msg1: string;
    failure_msg2: string;
    failure_msg3: string;
    instability: string;
    confession_typing: string;
    confession_main: string;
    confession_sub: string;
    btn_thanks: string;
    btn_close: string;
    btn_accept: string;
    btn_reject: string;
    proposal_text: string;
    reasons_title: string;
    reasons: string[];
    connection_meter: string;
    reject_messages: string[];
    shutdown: string;
    delivered: string;
    signal: string;
    encrypted: string;
    analysis_seq: string[];
    hand_detect_title: string;
    hand_detect_sub: string;
    hand_detect_msg: string;
    hand_detected: string;
    fragments: Fragment[];
}
