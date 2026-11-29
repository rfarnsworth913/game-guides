import { youtubeThumbnailUrl } from './youtube-thumbnail';

describe('YouTube thumbnail URLs', () => {
    it.each([
        'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=30',
        'https://youtu.be/dQw4w9WgXcQ?si=share',
        'https://m.youtube.com/watch?v=dQw4w9WgXcQ',
        'https://music.youtube.com/watch?v=dQw4w9WgXcQ',
        'https://youtube.com/shorts/dQw4w9WgXcQ',
        'https://youtube.com/live/dQw4w9WgXcQ',
        'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    ])('derives a thumbnail for %s', url => {
        expect(youtubeThumbnailUrl(url)).toBe('https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg');
    });
    it.each([
        '', 'file:///tmp/video', 'https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ',
        'https://youtube.com@evil.example/watch?v=dQw4w9WgXcQ',
        'https://youtu.be/invalid', 'https://youtube.com/playlist?list=dQw4w9WgXcQ',
        'https://youtube.com/watch?v=../image', 'https://youtube.com/embed/dQw4w9WgXcQ/extra',
    ])('does not generate thumbnails for unsupported URLs: %s', url => {
        expect(youtubeThumbnailUrl(url)).toBeNull();
    });
});
