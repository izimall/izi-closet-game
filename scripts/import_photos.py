"""Import owner-approved public product photos. Requires Pillow.
Usage: python scripts/import_photos.py '/path/to/2026년12월 신상 사진'
Review generated catalog and photos before publishing.
"""
import argparse, hashlib, json, re
from datetime import datetime
from pathlib import Path
from PIL import Image, ImageOps
ROOT=Path(__file__).resolve().parents[1]
def date_of(p, im):
    exif=im.getexif()
    date=exif.get(36867) or exif.get(36868) or exif.get(306)
    if date:
        try: return datetime.strptime(date,'%Y:%m:%d %H:%M:%S').isoformat()+'+09:00'
        except ValueError: pass
    match=re.search(r'(20\d{2})[-_.년 ]?(\d{2})[-_.월 ]?(\d{2})',p.name)
    if match:
        try: return datetime(*map(int,match.groups())).isoformat()+'+09:00'
        except ValueError: pass
    return datetime.fromtimestamp(p.stat().st_mtime).astimezone().isoformat()
def fingerprint(im):
    # Difference hash; resilient to resize and mild recompression.
    vals=list(im.convert('L').resize((9,8),Image.Resampling.LANCZOS).getdata())
    return sum((vals[r*9+c]>vals[r*9+c+1])<<(r*8+c) for r in range(8) for c in range(8))
def main():
    ap=argparse.ArgumentParser();ap.add_argument('folder',type=Path);args=ap.parse_args()
    if not args.folder.is_dir():ap.error('Photo folder not found')
    rows=[]
    for p in sorted(args.folder.rglob('*')):
        if p.suffix.lower() not in {'.jpg','.jpeg','.png','.webp','.heic','.heif'}:continue
        try:
            with Image.open(p) as im:
                date=date_of(p,im); img=ImageOps.exif_transpose(im).convert('RGB')
                img.thumbnail((1000,1300),Image.Resampling.LANCZOS)
                digest=hashlib.sha256(img.tobytes()).hexdigest()
                rows.append((date,p,img.copy(),digest,fingerprint(img)))
        except Exception as e: print('Skipped',p.name,str(e))
    rows.sort(key=lambda x:x[0],reverse=True)
    out=ROOT/'images'/'new-arrivals';out.mkdir(parents=True,exist_ok=True)
    result=[]; seen=set(); perceptual=[]
    for date,p,img,digest,ph in rows:
        if digest in seen or any((ph^h).bit_count()<=3 for h in perceptual): print('Duplicate candidate excluded:',p.name);continue
        seen.add(digest);perceptual.append(ph);key=digest[:16];name=f'new-{key}.webp'
        img.save(out/name,'WEBP',quality=86,method=6)
        result.append(dict(id='new-'+key,name=f'신상품 {len(result)+1:02}',image=f'images/new-arrivals/{name}',takenAt=date,photoHash=digest,tags=[],price=None,available=None,published=False))
    if not result:raise SystemExit('No photos imported; catalog unchanged')
    # Do not silently replace existing catalog or publish unreviewed assets.
    target=ROOT/'src'/'catalog-import-review.json'
    target.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'{len(result)} unique candidates, review {target}')
if __name__=='__main__':main()
