export declare class UploadService {
    private readonly uploadPath;
    constructor();
    getUploadPath(): string;
    validateFile(file: Express.Multer.File): void;
    generateFilename(originalName: string): string;
}
