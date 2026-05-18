import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
  return (
    <>
      <Navbar />

      <main className="about-main py-5 mt-5">
        <div className="container py-5">
          <h1 className="text-center display-5 fw-bold mb-5 text-dark">
            About Computer Shop
          </h1>

          <section className="about-intro mb-5">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <h2 className="h3 fw-bold mb-3">Established in 2015</h2>
                <p className="lead text-secondary">
                  Computer Shop started as a small computer repair shop in Phnom Penh
                  and has grown to become one of Cambodia's most trusted technology retailers.
                </p>
                <p className="text-secondary">
                  We specialize in providing high-quality laptops, desktops, and
                  accessories from world-renowned brands.
                </p>
              </div>

              <div className="col-lg-6">
                <div className="bg-white rounded-4 shadow p-5 text-center">
                  <i className="bi bi-pc-display-horizontal display-1 text-primary"></i>
                </div>
              </div>
            </div>
          </section>

          <section className="mission bg-primary text-white p-5 rounded-4 text-center mb-5">
            <h2 className="h3 fw-bold mb-3">Our Mission</h2>
            <p className="lead mb-0 mx-auto" style={{ maxWidth: '800px' }}>
              To make technology accessible to everyone in Cambodia by offering premium
              products at competitive prices with unmatched customer support.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}