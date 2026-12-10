import { imageSelectorConfig } from './image-selector.presets';
import { decodeImageFile, imageFileError, imageSizeMessages, imageUrlError } from './image-selector.validation';

describe('Image selector validation', () => {
    afterEach(() => vi.unstubAllGlobals());

    it('merges overrides without changing shared presets', () => {
        const overridden = imageSelectorConfig('game-icon',{recommendedWidth:256,readonly:true});
        expect(overridden.recommendedWidth).toBe(256);
        expect(overridden.readonly).toBe(true);
        expect(imageSelectorConfig('game-icon').recommendedWidth).toBe(512);
        expect(imageSelectorConfig('character-full-art').objectFit).toBe('contain');
        expect(imageSelectorConfig('story-banner').uploadMode).toBe('deferred');
    });

    it('rejects empty, oversized and unsupported files before upload', () => {
        const config=imageSelectorConfig('game-icon',{maxFileSizeMB:1});
        expect(imageFileError(new File([],'empty.png'),config)).not.toBe('');
        expect(imageFileError(new File([new Uint8Array(1_048_577)],'large.png'),config)).not.toBe('');
        expect(imageFileError(new File(['svg'],'drawing.svg',{type:'image/svg+xml'}),config)).not.toBe('');
        expect(imageFileError(new File(['bytes'],'icon.PNG',{type:'application/octet-stream'}),config)).toBe('');
        expect(imageFileError(new File(['bytes'],'icon.png'),{...config,acceptedFileTypes:['image/webp']})).not.toBe('');
    });

    it('warns about dimensions unless explicit enforcement is enabled', () => {
        const config=imageSelectorConfig('story-banner'),size={width:512,height:512};
        expect(imageSizeMessages(size,config).error).toBe('');
        expect(imageSizeMessages(size,config).warning).not.toBe('');
        expect(imageSizeMessages(size,{...config,enforceAspectRatio:true}).error).not.toBe('');
        expect(imageSizeMessages({width:1200,height:400},config)).toEqual({error:'',warning:''});
    });

    it('decodes files and closes temporary bitmaps, and reports corrupt content', async () => {
        const close=vi.fn();
        vi.stubGlobal('createImageBitmap',vi.fn().mockResolvedValueOnce({width:50,height:80,close}).mockRejectedValueOnce(new Error('Invalid image')));
        const file=new File(['bytes'],'icon.png');
        await expect(decodeImageFile(file)).resolves.toEqual({width:50,height:80});
        expect(close).toHaveBeenCalledTimes(1);
        await expect(decodeImageFile(file)).rejects.toThrow('Invalid image');
    });

    it('only accepts supported persistent image URL schemes and local references', () => {
        // eslint-disable-next-line no-script-url -- Verify that executable URLs are rejected, never evaluated.
        expect(imageUrlError('javascript:alert(1)')).not.toBe('');
        expect(imageUrlError('data:image/png;base64,test')).not.toBe('');
        expect(imageUrlError('https://example.com/icon.webp')).toBe('');
        expect(imageUrlError('/api/games/endfield/images/icon.webp')).toBe('');
    });
});
