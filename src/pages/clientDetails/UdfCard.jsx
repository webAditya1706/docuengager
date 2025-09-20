import { Accordion, AccordionDetails, AccordionSummary, Box, Grid } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import React, { useEffect } from 'react';

function UdfCard({ data }) {
    
    // Format "Date" fields once on mount
    useEffect(() => {
        data?.Table3?.forEach(itm => {
            if (itm.TextControlValue === "Date" && itm.UdfValue) {
                const months = {
                    Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
                    Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12'
                };
                const [month, day, year] = itm.UdfValue.trim().split(/\s+/);
                itm.UdfValue = `${day}/${months[month]}/${year}`;
            }
        });
    }, [data]);

    if (!data || Object.keys(data).length === 0) {
        return null; // No data at all
    }

    const renderableItems = data.Table?.filter(item =>
        data.Table3?.some(tableData => tableData.Tag === item.TagId)
    );

    if (!renderableItems || renderableItems.length === 0) {
        return <p>No UDF data available to display.</p>;
    }

    return (
        <Grid container spacing={2}>
            {renderableItems.map((item, i) => {
                const matchingRows = data.Table3.filter(tableData => tableData.Tag === item.TagId);

                return (
                    <Grid item xs={12} sm={12} md={6} lg={4} key={i}>
                        <Accordion className='accordian-box' defaultExpanded={i === 0}>
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                aria-controls={`panel${i}-content`}
                                id={`panel${i}-header`}
                                className='lato-semibold'
                            >
                                {item.TagName}
                            </AccordionSummary>
                            <AccordionDetails>
                                <Box className='table-responsive'>
                                    <table className='table'>
                                        <tbody>
                                            {matchingRows.map((tableData, idx) => (
                                                <tr key={idx}>
                                                    <th>{tableData.Name}</th>
                                                    <td>{tableData.UdfValue === "undefined" ? "" : tableData.UdfValue}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </Box>
                            </AccordionDetails>
                        </Accordion>
                    </Grid>
                );
            })}
        </Grid>
    );
}

export default UdfCard;
