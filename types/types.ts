export type Action = {
    name: string;
    method: string;
    url: string;
};

export type VaNumber = {
    bank: string;
    va_number: string;
};

export type Result = {
    status_code: string;
    transaction_id: string;
    order_id: string;
    gross_amount: string;
    payment_type: string;
    transaction_status: string;
    actions?: Action[];
    va_numbers?: VaNumber[];
    expiry_time: string;
    payment_code?: string;
    store?: string;
};