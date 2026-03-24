import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest } from 'next/server'
import { Document, Page, Text, View, StyleSheet, renderToBuffer, DocumentProps } from '@react-pdf/renderer'
import React from 'react'

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#0a0a0f',
    padding: 60,
    fontFamily: 'Courier',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  topLine: {
    width: '100%',
    height: 2,
    backgroundColor: '#00ff9d',
    marginBottom: 40,
  },
  bottomLine: {
    width: '100%',
    height: 2,
    backgroundColor: '#00ff9d',
    marginTop: 40,
  },
  accentLineSmall: {
    width: 80,
    height: 1,
    backgroundColor: '#00ff9d',
    marginVertical: 16,
    alignSelf: 'center',
  },
  academy: {
    fontSize: 22,
    color: '#00ff9d',
    letterSpacing: 8,
    textAlign: 'center',
    fontFamily: 'Courier',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 11,
    color: '#a0a0b0',
    letterSpacing: 4,
    textAlign: 'center',
    fontFamily: 'Courier',
    marginBottom: 4,
  },
  certTitle: {
    fontSize: 13,
    color: '#ffffff',
    letterSpacing: 3,
    textAlign: 'center',
    fontFamily: 'Courier',
    marginBottom: 32,
  },
  presentsText: {
    fontSize: 10,
    color: '#a0a0b0',
    textAlign: 'center',
    fontFamily: 'Courier',
    letterSpacing: 2,
    marginBottom: 16,
  },
  studentName: {
    fontSize: 32,
    color: '#ffffff',
    textAlign: 'center',
    fontFamily: 'Courier',
    marginBottom: 16,
    letterSpacing: 2,
  },
  completedText: {
    fontSize: 10,
    color: '#a0a0b0',
    textAlign: 'center',
    fontFamily: 'Courier',
    letterSpacing: 2,
    marginBottom: 12,
  },
  courseTitle: {
    fontSize: 16,
    color: '#00ff9d',
    textAlign: 'center',
    fontFamily: 'Courier',
    letterSpacing: 1,
    marginBottom: 32,
  },
  dateText: {
    fontSize: 10,
    color: '#a0a0b0',
    textAlign: 'center',
    fontFamily: 'Courier',
    letterSpacing: 2,
    marginBottom: 8,
  },
  verificationContainer: {
    marginTop: 'auto',
    alignItems: 'center',
  },
  verificationLabel: {
    fontSize: 8,
    color: '#606070',
    textAlign: 'center',
    fontFamily: 'Courier',
    letterSpacing: 1,
    marginBottom: 3,
  },
  verificationCode: {
    fontSize: 9,
    color: '#00ff9d',
    textAlign: 'center',
    fontFamily: 'Courier',
    letterSpacing: 2,
    opacity: 0.7,
  },
})

interface CertificatePDFProps {
  studentName: string
  courseTitle: string
  issuedAt: Date
  verificationCode: string
}

function CertificatePDF({ studentName, courseTitle, issuedAt, verificationCode }: CertificatePDFProps) {
  const formattedDate = issuedAt.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })

  return React.createElement(
    Document,
    null,
    React.createElement(
      Page,
      { size: 'A4', orientation: 'landscape', style: styles.page },
      React.createElement(View, { style: styles.topLine }),
      React.createElement(Text, { style: styles.academy }, 'EDU-X ACADEMY'),
      React.createElement(Text, { style: styles.subtitle }, '// EDUCATION PLATFORM //'),
      React.createElement(View, { style: styles.accentLineSmall }),
      React.createElement(Text, { style: styles.certTitle }, 'CERTIFICATE OF COMPLETION'),
      React.createElement(Text, { style: styles.presentsText }, 'BU BELGE ONAYLAR KI'),
      React.createElement(Text, { style: styles.studentName }, studentName),
      React.createElement(Text, { style: styles.completedText }, 'aşağıdaki kursu başarıyla tamamlamıştır:'),
      React.createElement(Text, { style: styles.courseTitle }, courseTitle),
      React.createElement(Text, { style: styles.dateText }, `Verilme Tarihi: ${formattedDate}`),
      React.createElement(View, { style: styles.accentLineSmall }),
      React.createElement(View, { style: styles.verificationContainer },
        React.createElement(Text, { style: styles.verificationLabel }, 'Doğrulama Kodu:'),
        React.createElement(Text, { style: styles.verificationCode }, verificationCode),
      ),
      React.createElement(View, { style: styles.bottomLine }),
    ),
  )
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth()
  if (!session) {
    return new Response(JSON.stringify({ error: 'Yetkisiz' }), { status: 401 })
  }

  const { id } = await params
  const certId = BigInt(id)

  const certificate = await prisma.certificate.findUnique({
    where: { id: certId },
    include: {
      user:   { select: { name: true } },
      course: { select: { title: true } },
    },
  })

  if (!certificate) {
    return new Response(JSON.stringify({ error: 'Sertifika bulunamadı' }), { status: 404 })
  }

  const isOwner = certificate.userId === BigInt(session.user.id)
  const isAdmin = session.user.role === 'ADMIN'

  if (!isOwner && !isAdmin) {
    return new Response(JSON.stringify({ error: 'Bu sertifikaya erişim izniniz yok' }), { status: 403 })
  }

  const pdfBuffer = await renderToBuffer(
    React.createElement(CertificatePDF, {
      studentName: certificate.user.name,
      courseTitle: certificate.course.title,
      issuedAt: certificate.issuedAt,
      verificationCode: certificate.verificationCode,
    }) as React.ReactElement<DocumentProps>,
  )

  const uint8 = new Uint8Array(pdfBuffer)

  return new Response(uint8, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="certificate-${certificate.verificationCode}.pdf"`,
    },
  })
}
