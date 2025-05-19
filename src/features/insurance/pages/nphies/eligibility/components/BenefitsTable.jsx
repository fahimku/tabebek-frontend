import React from "react";
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Box,
    useTheme
} from "@mui/material";

const BenefitsTable = () => {
    const theme = useTheme();

    // Static data
    const items = [
        {
            category: { coding: [{ display: "Preventive Care" }] },
            description: "Routine check-ups and screenings",
            network: { coding: [{ code: "IN" }] },
            unit: { coding: [{ code: "Annual" }] },
            term: { coding: [{ code: "Calendar Year" }] },
            benefit: [
                {
                    type: { coding: [{ code: "allowed-amount" }] },
                    allowedMoney: { value: 500, currency: "SAR" }
                },
                {
                    type: { coding: [{ code: "used-amount" }] },
                    usedMoney: { value: 150, currency: "SAR" }
                }
            ]
        },
        {
            category: { coding: [{ display: "Emergency Care" }] },
            description: "Emergency room services",
            network: { coding: [{ code: "ON" }] },
            unit: { coding: [{ code: "Per Visit" }] },
            term: { coding: [{ code: "Per Incident" }] },
            benefit: [
                {
                    type: { coding: [{ code: "allowed-amount" }] },
                    allowedMoney: { value: 1000, currency: "SAR" }
                }
            ]
        }
    ];

    const formatValue = (benefit) => {
        if (benefit.allowedMoney) {
            return `${benefit.allowedMoney.value} ${benefit.allowedMoney.currency}`;
        }
        return "";
    };

    const formatUsedValue = (benefit) => {
        if (benefit.usedMoney) {
            return `${benefit.usedMoney.value} ${benefit.usedMoney.currency}`;
        }
        return "";
    };

    return (
        <Paper elevation={3} sx={{ mt: 3 }} className="benefits">
            <Box sx={{
                bgcolor: theme.palette.grey[100],
                p: 1.5,
                borderBottom: `1px solid ${theme.palette.divider}`
            }}>
                <Typography variant="subtitle2">Benefits Details</Typography>
            </Box>

            {items.length > 0 ? (
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ width: '70%', textAlign: 'left' }}></TableCell>
                                <TableCell sx={{ width: '10%', textAlign: 'center' }}>Network</TableCell>
                                <TableCell sx={{ width: '10%', textAlign: 'center' }}>Unit</TableCell>
                                <TableCell sx={{ width: '10%', textAlign: 'center' }}>Term</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {items.map((item, index) => (
                                <React.Fragment key={index}>
                                    {/* Main Benefit Row */}
                                    <TableRow >
                                        <TableCell sx={{ textAlign: 'left' }}>
                                            <Box>
                                                <Typography variant="body2" color="success.main" fontWeight={500}>
                                                    {item.category.coding[0].display}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {item.description}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell sx={{ textAlign: 'center' }}>
                                            {item.network.coding[0].code} Network
                                        </TableCell>
                                        <TableCell sx={{ textAlign: 'center' }}>
                                            {item.unit.coding[0].code}
                                        </TableCell>
                                        <TableCell sx={{ textAlign: 'center' }}>
                                            {item.term.coding[0].code}
                                        </TableCell>
                                    </TableRow>

                                    {/* Nested Table */}
                                    <TableRow>
                                        <TableCell colSpan={4} sx={{ p: 0 }}>
                                            <Table size="small" sx={{
                                                '& .MuiTableRow-root:not(:last-child)': {
                                                    borderBottom: `1px dashed ${theme.palette.divider}`
                                                },
                                                '& .MuiTableCell-root': {
                                                    border: 'none',
                                                    py: 1.5
                                                },
                                            }}>
                                                <TableHead>
                                                    <TableRow sx={{
                                                        '& .MuiTableCell-root': {
                                                            borderBottom: `2px solid ${theme.palette.divider}`,
                                                            bgcolor: 'background.default'
                                                        }
                                                    }}>
                                                        <TableCell sx={{ width: '80%' }}>Benefit Type</TableCell>
                                                        <TableCell sx={{ width: '10%', textAlign: 'center' }}>Allowed</TableCell>
                                                        <TableCell sx={{ width: '10%', textAlign: 'center' }}>Used</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {item.benefit.map((benefit, benefitIndex) => (
                                                        <TableRow
                                                            key={benefitIndex}
                                                            
                                                        >
                                                            <TableCell sx={{ pl: 3 }}>
                                                                {benefit.type.coding[0].code.replace(/-/g, ' ')}
                                                            </TableCell>
                                                            <TableCell
                                                                sx={{
                                                                    textAlign: 'center',
                                                                    bgcolor: 'warning.light',
                                                                    border: 'none !important'
                                                                }}
                                                            >
                                                                {formatValue(benefit)}
                                                            </TableCell>
                                                            <TableCell
                                                                sx={{
                                                                    textAlign: 'center',
                                                                    bgcolor: 'success.light',
                                                                    border: 'none !important'
                                                                }}
                                                            >
                                                                {formatUsedValue(benefit)}
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableCell>
                                    </TableRow>

                                    {/* Spacer Row */}
                                    <TableRow sx={{
                                        borderTop: t => `1px dashed ${t.palette.divider}`,
                                        borderBottom: t => `1px dashed ${t.palette.divider}`
                                    }}>
                                        <TableCell colSpan={4} sx={{ height: '2rem' }} />
                                    </TableRow>
                                </React.Fragment>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            ) : (
                <Box sx={{ p: 3, textAlign: 'center' }}>
                    <Typography variant="body2">No data to display</Typography>
                </Box>
            )}
        </Paper>
    );
};

export default BenefitsTable;