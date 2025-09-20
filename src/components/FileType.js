import pdfIcon from '../assets/images/files-icon/pdf.png';
import xlsIcon from '../assets/images/files-icon/xls.png';
import mailIcon from '../assets/images/files-icon/mail.png';
import docIcon from '../assets/images/files-icon/doc.png';
import csvIcon from '../assets/images/files-icon/csv.png';
import htmlIcon from '../assets/images/files-icon/html.png';
import unknownIcon from '../assets/images/files-icon/unknown.png';
import pngIcon from '../assets/images/files-icon/png.png';
import jpgIcon from '../assets/images/files-icon/jpg.png';
import txtIcon from '../assets/images/files-icon/text.png';



const GetFileType = ({Type}) => {
   // Extracting data object from row
   //Type=Type.tolotoLowerCase();
   // console.log("file type", Type)
    let img; // Variable to hold the icon

    // Checking the Type property of the data object
    if (Type === "pdf") {
        // If Type is "pdf", assign PDF icon
        img = (
            <div className='img-format'>
                <img width='30' src={pdfIcon} alt='pdfIcon' />
            </div>
        );
    }
    else if (Type === "excel") {
        img = (
            <div className='img-format'>
                <img width='30' src={xlsIcon} alt='xlsIcon' />
            </div>
        )
    }
    else if (Type === "xlsx") {
        img = (
            <div className='img-format'>
                <img width='30' src={xlsIcon} alt='xlsIcon' />
            </div>
        )
    }
    else if (Type === "doc") {
        img = (<div className='img-format'>
            <img width='30' src={docIcon} alt='docIcon' />
        </div>)
    }
    else if (Type === "rtf") {
        img = (<div className='img-format'>
            <img width='30' src={docIcon} alt='docIcon' />
        </div>)
    }
    else if (Type === "docx") {
        img = (<div className='img-format'>
            <img width='30' src={docIcon} alt='docIcon' />
        </div>)
    }
    else if (Type === "msg") {
        img = (<div className='img-format'>
            <img width='30' src={mailIcon} alt='mailIcon' />
        </div>)
    }
    else if (Type === "eml") {
        img = (<div className='img-format'>
            <img width='30' src={mailIcon} alt='mailIcon' />
        </div>)
    }
    else if (Type === "csv") {
        img = (<div className='img-format'>
            <img width='30' src={csvIcon} alt='csvIcon' />
        </div>)
    }
    else if (Type === "html") {
        img = (<div className='img-format'>
            <img width='30' src={htmlIcon} alt='htmlIcon' />
        </div>)
    }
    else if (Type === "png") {
        img = (<div className='img-format'>
            <img width='30' src={pngIcon} alt='pngIcon' />
        </div>)
    }
    else if (Type === "jpg") {
        img = (<div className='img-format'>
            <img width='30' src={jpgIcon} alt='jpgIcon' />
        </div>)
    }
    else if (Type === "txt") {
        img = (<div className='img-format'>
            <img width='30' src={txtIcon} alt='txtIcon' />
        </div>)
    }
    else  {
        img = (<div className='img-format'>
            <img width='30' src={unknownIcon} alt='unknownIcon' />
        </div>)
    }

    return img; // Returning the icon
}

export default GetFileType;