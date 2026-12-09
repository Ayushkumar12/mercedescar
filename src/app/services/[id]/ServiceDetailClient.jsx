
'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  PhoneCall,
  Calendar,
  CheckCircle2,
  Award,
  ShieldCheck,
  Clock,
  Wrench,
} from 'lucide-react';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ServiceDetailClient({ initialService }) {
  if (!initialService) {
    return (
      <main className="container py-5">
        <h1>Service not available</h1>
        <Link href="/services">Back to Services</Link>
      </main>
    );
  }

  const service = initialService;

  const description =
    service.desc ||
    service.description ||
    'Contact Mercedes Garage Dubai for more information about this service.';

  const images = [
    ...(Array.isArray(service.imageUrls) ? service.imageUrls : []),
    service.imageUrl,
  ].filter(
    (image, index, array) =>
      typeof image === 'string' &&
      image.trim() !== '' &&
      array.indexOf(image) === index
  );

  return (
    <>
      <Header />

      <main className="bg-light min-vh-100">
        <section className="bg-dark text-white py-5">
          <div className="container py-4">
            <Link
              href="/services"
              className="text-white text-decoration-none d-inline-flex align-items-center gap-2 mb-4"
            >
              <ArrowLeft size={17} />
              All Mercedes Services
            </Link>

            <span className="badge bg-danger mb-3 d-table">
              MERCEDES-BENZ SPECIALISTS
            </span>

            <h1 className="fw-bold display-5 mb-3">
              {service.title || 'Mercedes-Benz Service'}
            </h1>

            <p className="text-white-50 mb-4" style={{ maxWidth: 750 }}>
              {description}
            </p>

            <div className="d-flex flex-wrap gap-2">
              <a
                href="tel:+971567888808"
                className="btn btn-danger rounded-pill px-4"
              >
                <PhoneCall size={16} className="me-2" />
                Call Now
              </a>

              <Link
                href="/contact-us"
                className="btn btn-outline-light rounded-pill px-4"
              >
                <Calendar size={16} className="me-2" />
                Book Appointment
              </Link>
            </div>
          </div>
        </section>

        <div className="bg-white border-bottom shadow-sm py-3">
          <div className="container">
            <div className="row text-center text-md-start g-3">
              <div className="col-6 col-md-3 d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
                <Award size={20} className="text-danger flex-shrink-0" aria-hidden="true" />
                <div className="text-start">
                  <div className="fw-bold small text-dark">Certified Technicians</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>Mercedes Specialist Team</div>
                </div>
              </div>
              <div className="col-6 col-md-3 d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
                <ShieldCheck size={20} className="text-danger flex-shrink-0" aria-hidden="true" />
                <div className="text-start">
                  <div className="fw-bold small text-dark">12-Month Warranty</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>100% Genuine OEM Parts</div>
                </div>
              </div>
              <div className="col-6 col-md-3 d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
                <Wrench size={20} className="text-danger flex-shrink-0" aria-hidden="true" />
                <div className="text-start">
                  <div className="fw-bold small text-dark">XENTRY Diagnostics</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>Al Quoz Mercedes Workshop</div>
                </div>
              </div>
              <div className="col-6 col-md-3 d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
                <Clock size={20} className="text-danger flex-shrink-0" aria-hidden="true" />
                <div className="text-start">
                  <div className="fw-bold small text-dark">Same-Day Options</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>Mon – Sat · 9 AM – 8 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="py-5">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
                  <h2 className="fw-bold mb-3">
                    {service.title || 'Service Details'}
                  </h2>

                  <p
                    className="text-secondary mb-3"
                    style={{ lineHeight: 1.9 }}
                  >
                    {description}
                  </p>

                  <p className="text-secondary mb-0" style={{ lineHeight: 1.8 }}>
                    Performed at our independent Mercedes garage and Mercedes workshop in Al Quoz, Dubai, every Mercedes repair, Mercedes service, and scheduled Mercedes maintenance task is completed by a certified Mercedes specialist, experienced Mercedes mechanic, and factory-trained Mercedes technician using XENTRY diagnostics and genuine OEM components.
                  </p>

                  {service.model && (
                    <p className="mt-3 mb-0">
                      <strong>Mercedes Model:</strong> {service.model}
                    </p>
                  )}

                  {service.price !== undefined &&
                    service.price !== null &&
                    service.price !== '' && (
                      <p className="text-danger fw-bold mt-3 mb-0">
                        Price: AED {service.price}
                      </p>
                    )}
                </div>

                <div className="bg-white rounded-4 shadow-sm p-4">
                  <h2 className="fw-bold h4 mb-3">
                    Frequently Asked Questions
                  </h2>
                  <details className="mb-2 p-3 border rounded-3 bg-light" open>
                    <summary className="fw-bold small" style={{ cursor: 'pointer' }}>
                      Do you use genuine parts for {service.title || 'this Mercedes service'} in Dubai?
                    </summary>
                    <p className="mt-2 mb-0 small text-secondary">
                      Yes. Every Mercedes repair and maintenance procedure at our Al Quoz Mercedes workshop uses genuine Mercedes-Benz OEM parts backed by a 12-month parts and labor warranty.
                    </p>
                  </details>
                  <details className="p-3 border rounded-3 bg-light">
                    <summary className="fw-bold small" style={{ cursor: 'pointer' }}>
                      Where is your Mercedes garage located in Dubai?
                    </summary>
                    <p className="mt-2 mb-0 small text-secondary">
                      Mercedes Garage Dubai is located at Warehouse #S2, Al Quoz 20C Street, Industrial Area 2, Dubai, open Monday to Saturday from 9:00 AM to 8:00 PM.
                    </p>
                  </details>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
                  <h3 className="h5 fw-bold mb-3">
                    Why Choose Mercedes Garage Dubai?
                  </h3>

                  <ul className="list-unstyled mb-0">
                    {[
                      'Dedicated Mercedes garage & workshop in Al Quoz',
                      'Certified Mercedes specialist & master mechanic',
                      'Dealer-level XENTRY technician diagnostics',
                      '12-month warranty on OEM parts & labor',
                    ].map((item) => (
                      <li
                        key={item}
                        className="d-flex gap-2 mb-3 text-secondary small"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-danger flex-shrink-0"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-4 shadow-sm p-4">
                  <h3 className="h5 fw-bold mb-3">Related Services</h3>
                  <div className="d-flex flex-wrap gap-2">
                    <Link href="/services" className="btn btn-outline-dark btn-sm rounded-pill px-3">All Services</Link>
                    <Link href="/car-class/all" className="btn btn-outline-dark btn-sm rounded-pill px-3">Car Classes</Link>
                    <Link href="/body-kits/amg-body-kits" className="btn btn-outline-danger btn-sm rounded-pill px-3">AMG Body Kits</Link>
                    <Link href="/contact-us" className="btn btn-danger btn-sm rounded-pill px-3">Book Service</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {images.length > 0 && (
          <section className="pb-5">
            <div className="container">
              <h2 className="fw-bold mb-4">Service Images</h2>

              <div className="row g-3">
                {images.map((image, index) => (
                  <div className="col-sm-6 col-lg-4" key={image}>
                    <Image
                      src={image}
                      alt={`${service.title || 'Mercedes service'} image ${index + 1}`}
                      width={400}
                      height={240}
                      sizes="(max-width: 576px) 94vw, (max-width: 992px) 46vw, 380px"
                      className="img-fluid rounded-4 w-100"
                      style={{
                        height: 240,
                        objectFit: 'cover',
                      }}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-5 bg-white border-top">
          <div className="container text-center">
            <h2 className="fw-bold mb-3">
              Need Help With Your Mercedes-Benz?
            </h2>

            <p className="text-secondary mb-4">
              Contact Mercedes Garage Dubai in Al Quoz, Dubai.
            </p>

            <a
              href="tel:+971567888808"
              className="btn btn-danger rounded-pill px-4 py-2"
            >
              <PhoneCall size={16} className="me-2" />
              +971 56 788 8808
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
