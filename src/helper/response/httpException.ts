export class HttpException extends Error {
    public status: number;
    public message: string;
    public toast: boolean;
    public data: Record<string, unknown>;
    public dynamicData: Record<string, unknown> | undefined;

    constructor(status: number, message: string, data?: Record<string, unknown>, toast = true, dynamicData?: Record<string, unknown> | undefined) {
        super(message);
        this.data = data;
        this.status = status || 400;
        this.message = message;
        this.toast = toast;
        this.dynamicData = dynamicData;
    }
}
