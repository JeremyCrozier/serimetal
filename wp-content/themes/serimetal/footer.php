        </main>  
        <footer id="footer">
            <div class="inside">
                <div class="footer-logo">
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="logo" aria-label="<?php bloginfo( 'name' ); ?>" title="Accueil">
                        <img src="/wp-content/uploads/icons/logo-serimetal-blue-white.svg" alt="<?php bloginfo( 'name' ); ?>" width="220" height="32" class="logo-desktop">
                    </a>
                    <div class="footer-logo-scmf">
                        <p class="heading-small">Adhérent au SCMF</p>
<<<<<<< HEAD
                        <img src="/wp-content/uploads/icons/logo-scmf.png" alt="SCMF" width="182" height="58">
=======
                        <img src="/wp-content/uploads/icons/logo-scmf.png" alt="SCMF" width="91" height="29">
>>>>>>> staging
                    </div>
                </div>

                <div class="footer-content">
                    <nav class="footer-nav" aria-label="<?php esc_attr_e( 'Nos Pôles', 'Serimetal' ); ?>">
                        <?php $poles_menu = wp_get_nav_menu_object( 'nos-poles' ); ?>
                        <?php if ( $poles_menu ) : ?>
                            <p class="footer-nav__title heading-small"><?php echo esc_html( $poles_menu->name ); ?></p>
                        <?php endif; ?>
                        <?php
                        wp_nav_menu(
                            array(
                                'menu'        => 'nos-poles',
                                'container'   => '',
                                'menu_class'  => 'menu menu-poles',
                                'fallback_cb' => false,
                            )
                        );
                        ?>
                    </nav>

                    <nav class="footer-nav" aria-label="<?php esc_attr_e( 'Navigation', 'Serimetal' ); ?>">
                        <?php $navigation_menu = wp_get_nav_menu_object( 'navigation' ); ?>
                        <?php if ( $navigation_menu ) : ?>
                            <p class="footer-nav__title heading-small"><?php echo esc_html( $navigation_menu->name ); ?></p>
                        <?php endif; ?>
                        <?php
                        wp_nav_menu(
                            array(
                                'menu'        => 'navigation',
                                'container'   => '',
                                'menu_class'  => 'menu menu-navigation',
                                'fallback_cb' => false,
                            )
                        );
                        ?>
                    </nav>

                    <div class="footer-contact">
                        <p>
                            116 Impasse Pasteur<br>
                            69780 Toussieu<br>
                            FRANCE
                        </p>
                        <?php
                        wp_nav_menu(
                            array(
                                'menu'        => 'reseaux-sociaux',
                                'container'   => '',
                                'menu_class'  => 'menu menu-social',
                                'fallback_cb' => false,
                            )
                        );
                        ?>
                    </div>
                </div>
            </div>

            <p class="footer-tagline">Concevoir. Fabriquer. Poser.</p>
        </footer>

        <?php wp_footer(); ?>
    </body>
</html>
