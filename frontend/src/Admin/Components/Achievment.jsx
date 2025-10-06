import { Button, Card, CardContent, Typography, Box } from '@mui/material'
import React from 'react'

const Achievment = () => {
  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: 3,
        boxShadow: 6,
        background: "linear-gradient(135deg, #f9fafb 0%, #e3f2fd 100%)",
        p: 2,
        width: "100%",      // full responsive
        maxWidth: 600,      // wider card
        minHeight: 242,
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Left Content */}
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: ".5px" }}>
          Shop with Zosh
        </Typography>

        <Typography
          variant="body2"
          sx={{ mt: 1, mb: 2, color: "text.secondary", fontStyle: "italic" }}
        >
          Congratulations 🎉🥳👏✨🎊
        </Typography>

        <Typography
          variant="h4"
          sx={{ my: 2, fontWeight: 700, color: "primary.main" }}
        >
          420.8K
        </Typography>

        <Button
          size="medium"
          variant="contained"
          sx={{
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            px: 3
          }}
        >
          View Sales
        </Button>
      </CardContent>

      {/* Right Trophy Image */}
      <Box sx={{ flexShrink: 0, pr: 3 }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/616/616489.png"
          alt="Trophy"
          style={{
            height: 120,
            width: "auto",
            objectFit: "contain"
          }}
        />

      </Box>
    </Card>
  )
}

export default Achievment
