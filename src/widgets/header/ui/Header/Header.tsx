import { ChangeEvent, useCallback, useState } from 'react';
import { Link, NavLink, useSearchParams } from 'react-router-dom';
import clsx from 'clsx';
import { useUnit } from 'effector-react';

import { setSliderPosition, useFilterExercises } from '@/entities/exercises';
import {
	$isRenderSlider,
	BackwardIcon,
	Button,
	ButtonGroup,
	ForwardIcon,
	Input,
	InputGroup,
	InputLabel,
	MenuIcon,
	SearchIcon,
} from '@/shared';
import { useSlider } from '@/widgets/header';

import style from './Header.module.css';

export default function Header() {
	const [isShowMenu, setIsShowMenu] = useState(false);
	const handleShowMenu = useCallback(() => {
		setIsShowMenu(!isShowMenu);
	}, [isShowMenu]);

	const [, setSearchParams] = useSearchParams();

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		e.preventDefault();
		setSearchParams({ search: e.target.value });
		setSliderPosition(0);
	};

	const isRenderSlider = useUnit($isRenderSlider);
	const { itemWithSearchFilter } = useFilterExercises();

	const { moveLeftSlider, moveRightSlider } = useSlider({
		loadingData: isRenderSlider && itemWithSearchFilter,
		sliderID: 'slider-exercises',
		gapSize: 32,
		onMove: setSliderPosition,
	});

	return (
		<header className={style.headerPage}>
			<nav className={style.navigation}>
				<Button onClick={handleShowMenu} status="primary" role="button">
					<MenuIcon />
				</Button>
				<div className="logo ms-3">
					<Link className={style.navigationLogo} to="/">
						PEApp
					</Link>
					<div className={style.navigationMotto}>
						Движение - жизнь
					</div>
				</div>

				<form
					className={style.searchInputForm}
					onSubmit={(e) => e.preventDefault()}
				>
					<InputGroup className={style.searchInputGroup}>
						<InputLabel linkedId="global-search" position="left">
							Найти упражнение
						</InputLabel>
						<Input
							className={style.searchInput}
							id="global-search"
							name="global-search"
							type="text"
							onChange={handleChange}
						/>
						<SearchIcon
							className={style.searchInputIcon}
							width={24}
							height={24}
							style={{
								'--icon-fill-color':
									'var(--ui-blue-magenta-100)',
							}}
						/>
					</InputGroup>
				</form>

				<div className={style.sliderManager}>
					<ButtonGroup>
						<Button
							onClick={moveLeftSlider}
							status="primary"
							className={style.sliderManagerBtn}
						>
							<BackwardIcon />
						</Button>
					</ButtonGroup>
					<ButtonGroup>
						<Button
							onClick={moveRightSlider}
							status="primary"
							className={style.sliderManagerBtn}
						>
							<ForwardIcon />
						</Button>
					</ButtonGroup>
				</div>
			</nav>
			<nav
				className={clsx(style.collapseMenu, {
					[style.collapseMenuActive]: isShowMenu,
				})}
				id="collapse-menu"
			>
				<ul className={style.collapseMenuBar}>
					<li className="nav-item mx-4">
						<NavLink to="about">О приложении</NavLink>
					</li>
					<li>
						<NavLink to="new">Добавить упражнение</NavLink>
					</li>
					<li>
						<NavLink to="execute">
							Настроить автозапуск упражнений
						</NavLink>
					</li>
				</ul>
			</nav>
		</header>
	);
}
