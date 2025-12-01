import { ChangeEvent, useCallback, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { useUnit } from 'effector-react';

import { setSliderPosition, useFilterExercises } from '@/entities/exercises';
import {
	$isRenderSlider,
	BackwardIcon,
	Button,
	ButtonGroup,
	CloseIcon,
	ForwardIcon,
	Input,
	InputGroup,
	InputLabel,
	MenuIcon,
	SearchIcon,
	useGlobalSearch,
} from '@/shared';
import { useSlider } from '@/widgets/header';

import style from './Header.module.css';

export default function Header() {
	const [isShowMenu, setIsShowMenu] = useState(false);
	const handleShowMenu = useCallback(() => {
		setIsShowMenu(!isShowMenu);
	}, [isShowMenu]);

	const { search, setSearchParams } = useGlobalSearch();
	const { pathname } = useLocation();

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		e.preventDefault();
		setSearchParams({ search: e.target.value });
		setSliderPosition(0);
	};

	const isRenderSlider = useUnit($isRenderSlider);
	const { itemWithSearchFilter } = useFilterExercises();

	const { moveLeftSlider, moveRightSlider, isDisableRight, isDisableLeft } =
		useSlider({
			loadingData: isRenderSlider && itemWithSearchFilter,
			sliderID: 'slider-exercises',
			gapSize: 32,
			onMove: setSliderPosition,
		});

	const isRoot = pathname === '/';
	const isCompactSearch = !isRoot && !(search && search !== '');

	return (
		<header className={style.headerPage}>
			<nav className={style.navigation}>
				<Button onClick={handleShowMenu} status="primary" role="button">
					<MenuIcon />
				</Button>
				<div className={style.logo}>
					<Link className={style.navigationLogo} to="/">
						PEApp
					</Link>
					<div className={style.navigationMotto}>
						Движение - жизнь
					</div>
				</div>

				<form
					className={clsx(style.searchInputForm, {
						[style.searchInputFormMaxWidth]: isCompactSearch,
					})}
					onSubmit={(e) => e.preventDefault()}
				>
					<InputGroup className={style.searchInputGroup}>
						<InputLabel
							className={style.searchInputLabel}
							linkedId="global-search"
							position="left"
						>
							Найти упражнение
						</InputLabel>
						<Input
							className={style.searchInput}
							id="global-search"
							name="global-search"
							type="text"
							onChange={handleChange}
							value={search}
						/>
						{search && (
							<Button
								className={style.searchClose}
								type="button"
								aria-label="Очистить поиск"
								title="Очистить поиск"
								onClick={() => setSearchParams('')}
							>
								<CloseIcon
									className={style.modalCloseIcon}
									width={24}
									height={24}
								/>
							</Button>
						)}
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

				{(isRoot || search) && (
					<div className={style.sliderManager}>
						<ButtonGroup>
							<Button
								onClick={moveRightSlider}
								status="primary"
								className={style.sliderManagerBtn}
								isDisabled={
									isDisableRight ||
									itemWithSearchFilter.length === 0
								}
							>
								<BackwardIcon />
							</Button>
						</ButtonGroup>
						<ButtonGroup>
							<Button
								onClick={moveLeftSlider}
								status="primary"
								className={style.sliderManagerBtn}
								isDisabled={
									isDisableLeft ||
									itemWithSearchFilter.length === 0
								}
							>
								<ForwardIcon />
							</Button>
						</ButtonGroup>
					</div>
				)}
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
