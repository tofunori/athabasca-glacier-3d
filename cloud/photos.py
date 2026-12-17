"""Extract a daily 13 h camera strip from the HydroShare archive. Local EXIF time, zone unknown."""
from PIL import Image,ImageOps
from pathlib import Path
import zipfile,sys,io,datetime as dt
def make_strip(photos,output):
    sheet=Image.new("RGB",(4*448,2*336))
    for day in range(8):
        name=f'2018/WSCT{4321+3*day}.JPG'
        img=Image.open(io.BytesIO(photos.read(name)))
        timestamp=img.getexif().get_ifd(34665)[36867]
        when=dt.datetime.strptime(timestamp,"%Y:%m:%d %H:%M:%S")
        if when.date()!=dt.date(2018,8,21+day) or when.hour!=13:raise ValueError(timestamp)
        tile=ImageOps.exif_transpose(img).convert('RGB').resize((448,336),Image.Resampling.LANCZOS)
        sheet.paste(tile,((day%4)*448,(day//4)*336))
    sheet.save(output,'WEBP',quality=76,method=5)
if __name__=="__main__":
    with zipfile.ZipFile(sys.argv[1]) as photos:
        make_strip(photos,Path('public/terrain2018.webp'))
